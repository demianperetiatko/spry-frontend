import React from 'react';
import { Dialog } from 'components';
import { Button, FieldWrapper, Input, Loading, Select } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { Controller, useForm } from 'react-hook-form';
import { Member } from 'globals/types/Member';
import { getCurrencySign } from 'globals/utils/getCurrencySign';
import { useOrganization } from 'globals/hooks';
import { useTeamsList } from 'globals/hooks/useTeamsList';
import { UserChip } from 'components/features';
import styles from './EditMemberDialog.module.scss';
import { useMembers } from 'globals/hooks/useMembers';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { getCostLabel } from 'globals/utils/getCostLabel';
import { memberTeamsToOptions } from '../utils';
import { DefaultOptionProps } from 'components/forms/Select/DefaultOption';

type EditMemberFormValues = {
  cost: number;
  teams: DefaultOptionProps[];
};

type EditMemberDialogProps = {
  isOpen: boolean;
  member: Member;
  onClose: () => void;
  onEdit: (values: EditMemberFormValues) => void;
  readOnly?: boolean;
};

export function EditMemberDialog({
  isOpen,
  member,
  onClose,
  onEdit,
  readOnly = false,
}: EditMemberDialogProps) {
  const { costSettings } = useOrganization();
  const { teamsListQuery } = useTeamsList();
  const { resendInvitation } = useMembers(false);
  const { data: teamsListData } = teamsListQuery;
  const { data: costSettingsData } = costSettings;

  const formData = useForm<EditMemberFormValues>({
    defaultValues: {
      cost: member.cost ?? undefined,
      teams: memberTeamsToOptions(member.teams),
    },
  });

  const { formState, handleSubmit, control } = formData;

  const handleEdit = () => {
    handleSubmit((values) => {
      onEdit(values);
    })();
  };

  const handleResendInvitation = () => {
    resendInvitation
      .mutateAsync(member.id)
      .then(() => {
        toast.success('Invitation sent successfully');
      })
      .catch((error) => {
        toast.error(error.message || 'Failed to send invitation');
      });
  };

  const validateCost = (value: number) => {
    if (value < 0) return 'The amount must be at least 0';
    return true;
  };

  const teamOptions = teamsListData?.map((team) => ({
    label: team.name,
    value: team.id,
  }));

  const dialogActions = () => {
    const isDirty = formState.isDirty;
    return (
      <>
        <Button variant="secondary" onClick={onClose}>
          {isDirty && !readOnly ? 'Cancel' : 'Done'}
        </Button>
        {isDirty && !readOnly && (
          <Button variant="primary" onClick={handleEdit}>
            Save
          </Button>
        )}
      </>
    );
  };

  const isLoading = costSettings.isFetching || teamsListQuery.isFetching;
  const isAverageCost = costSettingsData?.cost_type === 'average';
  const isCostDisabled = costSettingsData?.cost_is_active === false;
  const isNoTeams = !teamsListData || teamsListData.length === 0;

  return (
    <Dialog
      isOpen={isOpen}
      width="500px"
      title={'Details'}
      onDismiss={onClose}
      contentClassName={styles.dialogContent}
      dialogActions={dialogActions()}
    >
      {isLoading ? (
        <Loading isLoading overlay={false} />
      ) : (
        <>
          <div className={styles.memberPanel}>
            <div className={styles.panelSection}>
              <UserChip
                userName={member.name}
                email={member.email}
                userPic={member.photo_url}
              />
            </div>
            {member.status !== 'active' && (
              <div className={styles.panelSection}>
                <p className={styles.panelText}>
                  This member hasn’t accepted the invite yet.
                </p>
                <Button
                  isLoading={resendInvitation.isPending}
                  loadingText="Sending..."
                  variant="secondary"
                  onClick={handleResendInvitation}
                >
                  Resend invite
                </Button>
              </div>
            )}
          </div>
          <form>
            <Controller
              control={control}
              name="teams"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <FieldWrapper errorMessage={error?.message} label="Team">
                  {isNoTeams ? (
                    <p className={styles.noFieldMessage}>
                      No teams created. Go to{' '}
                      <Link to="/settings/teams">Teams settings</Link> to set up
                      this feature.
                    </p>
                  ) : (
                    <Select
                      options={teamOptions}
                      menuPosition="fixed"
                      isMulti
                      value={value}
                      isClearable={false}
                      onChange={onChange}
                      placeholder="Select team"
                      isDisabled={readOnly}
                    />
                  )}
                </FieldWrapper>
              )}
            />
            <Controller
              control={control}
              rules={{ validate: validateCost }}
              name="cost"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <FieldWrapper
                  label={getCostLabel(costSettingsData)}
                  errorMessage={error?.message}
                >
                  {isCostDisabled ? (
                    <p className={styles.noFieldMessage}>
                      Go to{' '}
                      <Link to={'/settings/meetings-costs'}>
                        Meetings cost settings
                      </Link>{' '}
                      to activate this functionality.
                    </p>
                  ) : (
                    <>
                      <Input
                        type="number"
                        value={value}
                        containerClassName={styles.costField}
                        disabled={isAverageCost || readOnly}
                        onChange={onChange}
                        min={0}
                        prefix={
                          <span>
                            {getCurrencySign(costSettingsData?.currency_code) ||
                              '$'}
                          </span>
                        }
                      />
                      {isAverageCost && (
                        <p className={styles.averageCostMessage}>
                          The average cost can’t be edited at member level.
                        </p>
                      )}
                    </>
                  )}
                </FieldWrapper>
              )}
            />
          </form>
        </>
      )}
    </Dialog>
  );
}

// use modal as a hook (returns a promise)
export const useEditMemberDialog = () => {
  return usePromiseModal<
    EditMemberFormValues,
    { member: Member; readOnly?: boolean }
  >(({ show, onDismiss, onSubmit, member, readOnly }) => {
    return (
      <EditMemberDialog
        isOpen={show}
        member={member}
        onClose={onDismiss}
        onEdit={(values) => {
          onSubmit(values);
        }}
        readOnly={readOnly}
      />
    );
  });
};
