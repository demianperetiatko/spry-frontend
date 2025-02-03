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

type EditTeamDialogProps = {
  isOpen: boolean;
  teamId: number;
  onClose: () => void;
  onEdit: (values: CreateTeamValues) => void;
};

export function EditTeamDialog({
  isOpen,
  teamId,
  onClose,
  onEdit,
}: EditTeamDialogProps) {
  const { teamDetails, isFetching } = useTeam(teamId);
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
      const teamMembers = teamDetails.team_members.map((member) => ({
        label: member.email,
        value: member.member_id,
        avatar: member.photo_url,
        name: member.name,
        email: member.email,
        isManager: member.type === 'manager',
      }));

      const managerId = teamDetails.team_members.find(
        (member) => member.type === 'manager',
      )?.member_id;

      reset({
        name: teamDetails.name,
        manager_id: managerId,
        team_members: teamMembers,
      });
    }
  }, [teamDetails, reset]);

  const handleEdit = () => {
    handleSubmit((values) => {
      onEdit({
        name: values.name,
        team_members: parseTeamMembers(values.team_members, values.manager_id),
      });
    })();
  };

  const dialogActions = () => {
    const isDirty = formState.isDirty;
    return (
      <>
        <Button variant="secondary" onClick={onClose}>
          {isDirty ? 'Cancel' : 'Done'}
        </Button>
        {isDirty && (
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
      title={'Edit team'}
      onDismiss={onClose}
      dialogActions={dialogActions()}
    >
      {teamId && isFetching ? (
        <Loading isLoading overlay={false} />
      ) : (
        <>
          <TeamDialogForm formData={formData} allMembers={membersList.data} />
        </>
      )}
    </Dialog>
  );
}

// use modal as a hook (returns a promise)
export const useEditTeamDialog = () => {
  return usePromiseModal<CreateTeamValues, { teamId: number }>(
    ({ show, onDismiss, onSubmit, teamId }) => {
      return (
        <EditTeamDialog
          isOpen={show}
          teamId={teamId}
          onClose={onDismiss}
          onEdit={(values) => {
            onSubmit(values);
          }}
        />
      );
    },
  );
};
