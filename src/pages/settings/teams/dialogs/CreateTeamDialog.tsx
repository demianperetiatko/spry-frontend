import React, { useState } from 'react';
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
  onCreate: (values: CreateTeamValues) => Promise<void>;
};

export function CreateTeamDialog({
  isOpen,
  onClose,
  onCreate,
}: CreateTeamDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { membersList } = useMembers(true);
  const formData = useForm<TeamDialogFormValues>({
    defaultValues: {
      name: '',
      team_manager: null,
      team_members: [],
    },
  });
  const { handleSubmit } = formData;

  const handleCreate = () => {
    handleSubmit(async (values) => {
      setIsLoading(true);
      try {
        await onCreate({
          name: values.name,
          team_members: parseTeamMembers(values.team_members),
        });
      } finally {
        setIsLoading(false);
      }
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
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleCreate}
            isLoading={isLoading}
            loadingText={'Creating...'}
          >
            Create
          </Button>
        </>
      }
    >
      <TeamDialogForm formData={formData} allMembers={membersList.data} />
    </Dialog>
  );
}

export const useCreateTeamDialog = (
  saveFn: (values: CreateTeamValues) => Promise<void>,
) => {
  return usePromiseModal<CreateTeamValues>(({ show, onDismiss, onSubmit }) => {
    return (
      <CreateTeamDialog
        isOpen={show}
        onClose={onDismiss}
        onCreate={async (values) => {
          await saveFn(values);
          onSubmit(values);
        }}
      />
    );
  });
};
