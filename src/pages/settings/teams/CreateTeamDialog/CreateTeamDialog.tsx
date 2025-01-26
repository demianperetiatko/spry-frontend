import React from 'react';
import { Dialog } from 'components';
import { Button, Input, SearchableSelect } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { Controller, useForm } from 'react-hook-form';
import { useMembers } from 'globals/hooks/useMembers';

type CreateTeamFormValues = {
  name: string;
  manager_id: string;
  members: {
    type: 'manager' | 'member';
    member_id: string;
  }[];
};

type CreateTeamDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (values: CreateTeamFormValues) => void;
};

export function CreateTeamDialog({
  isOpen,
  onClose,
  onCreate,
}: CreateTeamDialogProps) {
  const { membersList } = useMembers(true);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<CreateTeamFormValues>();

  const managerOptions = membersList.data.data.map((member) => ({
    label: member.email,
    value: member.id,
  }));

  const handleCreate = () => {
    handleSubmit(onCreate, (values) => {
      console.log('invalid values', values);
    })();
  };

  return (
    <Dialog
      isOpen={isOpen}
      width="570px"
      title="Create Team"
      onDismiss={onClose}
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
      <form onSubmit={handleSubmit(onCreate)}>
        <Input
          type="text"
          label="Team Name"
          {...register('name', {
            required: { message: 'Team name is required', value: true },
          })}
          errorMessage={errors.name?.message}
          onChange={(value: string) => setValue('name', value)}
        />
        <Controller
          control={control}
          name="manager_id"
          render={({ field: { onChange, value } }) => (
            <SearchableSelect
              label="Manager"
              placeholder="Search by name or email"
              options={managerOptions}
              selectedValue={value}
              onValueChange={onChange}
            />
          )}
        />
      </form>
    </Dialog>
  );
}

// use modal as a hook (returns a promise)
export const useCreateTeamDialog = () => {
  return usePromiseModal<CreateTeamFormValues>(
    ({ show, onSubmit, onDismiss }) => (
      <CreateTeamDialog
        isOpen={show}
        onClose={onDismiss}
        onCreate={(values) => {
          console.log('hook values', values);
          onSubmit(values);
        }}
      />
    ),
  );
};
