import { FieldWrapper, Input, Select } from 'components/forms';
import { Member } from 'globals/types/Member';
import React from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import MemberPicker, { MemberOption } from './MemberPicker/MemberPicker';

export type TeamDialogFormValues = {
  name: string;
  team_manager: MemberOption;
  team_members: MemberOption[];
};

type TeamDialogFormProps = {
  formData: UseFormReturn<TeamDialogFormValues>;
  allMembers: Member[];
  readOnly?: boolean;
};

export function TeamDialogForm({
  formData,
  allMembers,
  readOnly = false,
}: TeamDialogFormProps) {
  const { control, setValue, watch } = formData;
  const teamMembers = watch('team_members');

  const managerOptions: MemberOption[] = allMembers.map((member) => ({
    label: member.email,
    value: member.id,
    isManager: true,
    name: member.name,
    email: member.email,
    showAvatar: true,
    avatar: member.photo_url,
  }));

  const handleManagerChange = (newManager: MemberOption) => {
    // Same manager already in team - do nothing
    const existingSameManager = teamMembers.find(
      (member) => member.value === newManager.value && member.isManager,
    );
    if (existingSameManager) {
      return;
    }
    // Remove manager status from any member that is currently a manager
    const updatedMembers = teamMembers.map((member) =>
      member.isManager ? { ...member, isManager: false } : member,
    );

    // Check if the user (with newManager id) already exists in the team
    const userIndex = updatedMembers.findIndex(
      (member) => member.value === newManager.value,
    );

    if (userIndex !== -1) {
      // If the user with managerId already in team - make him manager
      updatedMembers[userIndex].isManager = true;
    } else {
      // If no manager in team add new manager;
      updatedMembers.push({ ...newManager, isManager: true });
    }

    setValue('team_members', updatedMembers, { shouldDirty: true });
  };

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
                onChange={onChange}
                disabled={readOnly}
              />
            </FieldWrapper>
          )}
        />
        <Controller
          control={control}
          rules={{
            required: { message: 'This field can’t be empty ', value: true },
          }}
          name="team_manager"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <FieldWrapper errorMessage={error?.message} label="Manager">
              <Select
                options={managerOptions}
                menuPosition="fixed"
                value={value}
                onChange={(value: MemberOption) => {
                  onChange(value);
                  handleManagerChange(value);
                }}
                placeholder="Search by email"
                isDisabled={readOnly}
              />
            </FieldWrapper>
          )}
        />
      </form>
      <MemberPicker
        allMembers={allMembers}
        selectedMembers={teamMembers}
        onChange={(newMembers) => {
          setValue('team_members', newMembers, { shouldDirty: true });
        }}
        readOnly={readOnly}
      />
    </>
  );
}
