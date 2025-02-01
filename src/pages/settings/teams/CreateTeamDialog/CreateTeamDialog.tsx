import React from 'react';
import { Dialog } from 'components';
import { Button, Input, FieldWrapper, Select } from 'components/forms';
import { usePromiseModal } from '@prezly/react-promise-modal';
import { Controller, useForm } from 'react-hook-form';
import { useMembers } from 'globals/hooks/useMembers';
import MemberPicker from './MemberPicker';
import { CreateTeamValues, ParsedMember } from 'globals/services/teamsService';

type CreateTeamFormValues = {
  name: string;
  manager_id: number;
};

type ManagerOption = {
  label: string;
  value: number;
  avatar: string | null;
};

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
  const [teamMembers, setTeamMembers] = React.useState<ParsedMember[]>([]);
  const { membersList } = useMembers(true);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    watch,
    formState: { errors },
  } = useForm<CreateTeamFormValues>();

  const managerOptions = membersList.data.map((member) => ({
    label: member.email,
    value: member.id,
    avatar: member.photo_url,
  }));

  const handleCreate = () => {
    handleSubmit((values) => {
      onCreate({
        name: values.name,
        team_members: teamMembers,
      });
    })();
  };

  const managerId = watch('manager_id');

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
      <form>
        <FieldWrapper errorMessage={errors.name?.message} label="Team name">
          <Input
            type="text"
            {...register('name', {
              required: { message: 'Team name is required', value: true },
            })}
            onChange={(value: string) => setValue('name', value)}
          />
        </FieldWrapper>
        <Controller
          control={control}
          rules={{ required: { message: 'Manager is required', value: true } }}
          name="manager_id"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <FieldWrapper errorMessage={error?.message} label="Manager">
              <Select
                options={managerOptions}
                menuPosition="fixed"
                value={managerOptions.find((option) => option.value === value)}
                onChange={(selectedOption: ManagerOption) => {
                  onChange(selectedOption.value);
                }}
                placeholder="Search by name or email"
              />
            </FieldWrapper>
          )}
        />
      </form>
      <MemberPicker
        allMembers={membersList.data}
        managerId={managerId}
        onChange={setTeamMembers}
      />
    </Dialog>
  );
}

// use modal as a hook (returns a promise)
export const useCreateTeamDialog = () => {
  return usePromiseModal<CreateTeamValues>(({ show, onSubmit, onDismiss }) => (
    <CreateTeamDialog
      isOpen={show}
      onClose={onDismiss}
      onCreate={(values) => {
        onSubmit(values);
      }}
    />
  ));
};
