import React from 'react';
import { Dialog } from 'components';
import { Button } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { useForm } from 'react-hook-form';
import { useMembers } from 'globals/hooks/useMembers';
import { CreateTeamValues } from 'globals/services/teamsService';
import { TeamDialogForm, TeamDialogFormValues } from './TeamDialogForm';
import { parseTeamMembers } from '../utils';
import dialogStyles from 'components/Dialog/Dialog.module.scss';

type CreateTeamDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (values: CreateTeamValues) => void;
};

export function CreateTeamDialog({
  isOpen,
  onClose,
  onCreate,
}: CreateTeamDialogProps) {
  const { membersList } = useMembers(true);
  const formData = useForm<TeamDialogFormValues>({
    defaultValues: {
      name: '',
      team_members: [],
    },
  });
  const { handleSubmit } = formData;

  const handleCreate = () => {
    handleSubmit((values) => {
      onCreate({
        name: values.name,
        team_members: parseTeamMembers(values.team_members),
      });
    })();
  };

  return (
    <Dialog
      isOpen={isOpen}
      width="570px"
      title={'Create team'}
      onDismiss={onClose}
      contentBorderBottom={true}
      contentClassName={dialogStyles.noPaddingTop}
      dialogActions={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreate}>
            Create
          </Button>
        </>
      }
    >
      <TeamDialogForm formData={formData} allMembers={membersList.data} />
    </Dialog>
  );
}

// use modal as a hook (returns a promise)
export const useCreateTeamDialog = () => {
  return usePromiseModal<CreateTeamValues>(({ show, onDismiss, onSubmit }) => {
    return (
      <CreateTeamDialog
        isOpen={show}
        onClose={onDismiss}
        onCreate={(values) => {
          onSubmit(values);
        }}
      />
    );
  });
};
