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
import { useMembers } from 'globals/hooks/useMembers';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { getCostLabel } from 'globals/utils/getCostLabel';
import { memberTeamsToOptions } from '../utils';
import { DefaultOptionProps } from 'components/forms/Select/DefaultOption';
import { useContent } from 'globals/hooks/useContent';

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
  const { getContent } = useContent();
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
        toast.success(
          getContent('settings.members.editDialog.toast.resendSuccess'),
        );
      })
      .catch((error) => {
        toast.error(
          error.message ||
            getContent('settings.members.editDialog.toast.resendError'),
        );
      });
  };

  const validateCost = (value: number) => {
    if (value < 0)
      return getContent('settings.members.editDialog.validation.costMin');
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
          {isDirty && !readOnly
            ? getContent('settings.members.editDialog.cancelBtn')
            : getContent('settings.members.editDialog.doneBtn')}
        </Button>
        {isDirty && !readOnly && (
          <Button variant="primary" onClick={handleEdit}>
            {getContent('settings.members.editDialog.saveBtn')}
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
      title={getContent('settings.members.editDialog.title')}
      onDismiss={onClose}
      contentClassName="pt-0 pb-0 border-b border-neutral-30"
      dialogActions={dialogActions()}
    >
      {isLoading ? (
        <Loading isLoading overlay={false} />
      ) : (
        <>
          <div className="flex flex-col bg-neutral-15 border border-neutral-30 rounded-[6px] mb-6">
            <div className="p-4 border-b border-neutral-30 last:border-b-0">
              <UserChip
                userName={member.name}
                email={member.email}
                userPic={member.photo_url}
              />
            </div>
            {member.status !== 'active' && (
              <div className="p-4 border-b border-neutral-30 last:border-b-0">
                <p className="t-helper text-neutral-70 mt-0 mb-4">
                  {getContent('settings.members.editDialog.statusPillText')}
                </p>
                <Button
                  isLoading={resendInvitation.isPending}
                  loadingText={getContent(
                    'settings.members.editDialog.sending',
                  )}
                  variant="secondary"
                  onClick={handleResendInvitation}
                >
                  {getContent('settings.members.editDialog.resendInviteBtn')}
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
                <FieldWrapper
                  errorMessage={error?.message}
                  label={getContent('settings.members.editDialog.teamLabel')}
                >
                  {isNoTeams ? (
                    <p className="t-body2 mt-0">
                      {getContent('settings.members.editDialog.noTeamsMessage')}{' '}
                      <Link to="/settings/teams">
                        {getContent('settings.members.editDialog.noTeamsLink')}
                      </Link>{' '}
                      {getContent('settings.members.editDialog.noTeamsSuffix')}
                    </p>
                  ) : (
                    <Select
                      options={teamOptions}
                      menuPosition="fixed"
                      isMulti
                      value={value}
                      isClearable={false}
                      onChange={onChange}
                      placeholder={getContent(
                        'settings.members.editDialog.placeholder',
                      )}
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
                    <p className="t-body2 mt-0">
                      {getContent(
                        'settings.members.editDialog.costDisabledMessage',
                      )}{' '}
                      <Link to={'/settings/meetings-costs'}>
                        {getContent(
                          'settings.members.editDialog.costDisabledLink',
                        )}
                      </Link>{' '}
                      {getContent(
                        'settings.members.editDialog.costDisabledSuffix',
                      )}
                    </p>
                  ) : (
                    <>
                      <Input
                        type="number"
                        value={value}
                        containerClassName="w-[150px]"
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
                        <p className="t-helper text-neutral-60 mt-1">
                          {getContent(
                            'settings.members.editDialog.averageCostMessage',
                          )}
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
