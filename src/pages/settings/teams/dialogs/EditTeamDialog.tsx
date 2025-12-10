import React, { useEffect } from 'react';
import { Dialog } from 'components';
import { Button, Loading } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { useForm } from 'react-hook-form';
import { useMembers } from 'globals/hooks/useMembers';
import { CreateTeamValues } from 'globals/services/teamsService';
import { useTeam } from 'globals/hooks/useTeam';
import { TeamDialogForm, TeamDialogFormValues } from './TeamDialogForm';
import { parseTeamMembers } from '../utils';
import dialogStyles from 'components/Dialog/Dialog.module.scss';
import { useProfile } from 'globals/hooks';
import {
  formatYouTeamMember,
  formatYouTitle,
} from 'globals/utils/formatYouTitle';

type EditTeamDialogProps = {
  isOpen: boolean;
  teamId: number;
  onClose: () => void;
  onEdit: (values: CreateTeamValues) => void;
  readOnly?: boolean;
};

export function EditTeamDialog({
  isOpen,
  teamId,
  onClose,
  onEdit,
  readOnly = false,
}: EditTeamDialogProps) {
  const { data: teamDetails, isFetching } = useTeam(teamId);
  const { profile } = useProfile();
  const { membersList } = useMembers(true);
  const formData = useForm<TeamDialogFormValues>({
    defaultValues: {
      name: '',
      team_members: [],
    },
  });

  const { reset, formState, handleSubmit } = formData;

  // format values from API to match the form structure;
  useEffect(() => {
    if (teamDetails) {
      const teamMembers = teamDetails.team_members
        .map((member) => formatYouTeamMember(profile?.id, member))
        .map((member) => ({
          label: member.email + formatYouTitle(profile?.id, member.member_id),
          value: member.member_id,
          avatar: member.photo_url,
          name: member.name,
          email: member.email,
          isManager: member.type === 'manager',
        }));

      const manager = teamMembers.find((member) => member.isManager);

      reset({
        name: teamDetails.name + formatYouTitle(profile?.id, teamDetails.id),
        team_manager: manager,
        team_members: teamMembers,
      });
    }
  }, [teamDetails, reset, profile]);

  const handleEdit = () => {
    handleSubmit((values) => {
      onEdit({
        name: values.name,
        team_members: parseTeamMembers(values.team_members),
      });
    })();
  };

  const dialogActions = () => {
    const isDirty = formState.isDirty;
    return (
      <>
        <Button variant="secondary" onClick={onClose}>
          {isDirty && !readOnly ? 'Cancel' : 'Done'}
        </Button>
        {isDirty && !readOnly && (
          <Button variant="primary" onClick={handleEdit}>
            Save changes
          </Button>
        )}
      </>
    );
  };

  return (
    <Dialog
      isOpen={isOpen}
      width="570px"
      title={'Details'}
      onDismiss={onClose}
      contentBorderBottom={true}
      contentClassName={dialogStyles.noPaddingTop}
      dialogActions={dialogActions()}
    >
      {teamId && isFetching ? (
        <Loading isLoading overlay={false} />
      ) : (
        <>
          <TeamDialogForm
            formData={formData}
            allMembers={membersList.data}
            readOnly={readOnly}
          />
        </>
      )}
    </Dialog>
  );
}

// use modal as a hook (returns a promise)
export const useEditTeamDialog = () => {
  return usePromiseModal<
    CreateTeamValues,
    { teamId: number; readOnly?: boolean }
  >(({ show, onDismiss, onSubmit, teamId, readOnly }) => {
    return (
      <EditTeamDialog
        isOpen={show}
        teamId={teamId}
        onClose={onDismiss}
        onEdit={(values) => {
          onSubmit(values);
        }}
        readOnly={readOnly}
      />
    );
  });
};
