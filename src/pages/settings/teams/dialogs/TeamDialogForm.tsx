import { FieldWrapper, Input, Select } from 'components/forms';
import { Member } from 'globals/types/Member';
import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import MemberPicker, { MemberOption } from './MemberPicker/MemberPicker';

export type TeamDialogFormValues = {
  name: string;
  manager_id: number;
  team_members: MemberOption[];
};

type ManagerSelectOption = {
  label: string;
  value: number;
  avatar: string | null;
};

type TeamDialogFormProps = {
  formData: UseFormReturn<TeamDialogFormValues>;
  allMembers: Member[];
};

export function TeamDialogForm({ formData, allMembers }: TeamDialogFormProps) {
  const { control, setValue, watch } = formData;
  const managerId = watch('manager_id');
  const teamMembers = watch('team_members');

  const managerOptions: ManagerSelectOption[] = allMembers.map((member) => ({
    label: member.email,
    value: member.id,
    showAvatar: true,
    avatar: member.photo_url,
  }));

  return (
    <>
      <form>
        <Controller
          control={control}
          name="name"
          rules={{
            required: { message: 'This field can’t be empty', value: true },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <FieldWrapper errorMessage={error?.message} label="Team name">
              <Input
                type="text"
                value={value}
                onChange={(value: string) => onChange(value)}
              />
            </FieldWrapper>
          )}
        />
        <Controller
          control={control}
          rules={{
            required: { message: 'This field can’t be empty ', value: true },
          }}
          name="manager_id"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <FieldWrapper errorMessage={error?.message} label="Manager">
              <Select
                options={managerOptions}
                menuPosition="fixed"
                value={managerOptions.find((option) => option.value === value)}
                onChange={(selectedOption: ManagerSelectOption) => {
                  onChange(selectedOption.value);
                }}
                placeholder="Search by name or email"
              />
            </FieldWrapper>
          )}
        />
      </form>
      <MemberPicker
        allMembers={allMembers}
        selectedMembers={teamMembers}
        managerId={managerId}
        onChange={(v) => {
          setValue('team_members', v, { shouldDirty: true });
        }}
      />
    </>
  );
}
