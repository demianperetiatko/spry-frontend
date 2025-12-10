import { FieldWrapper, Input, Select } from 'components/forms';
import { Member } from 'globals/types/Member';
import React, { useState } from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import MemberPicker, { MemberOption } from './MemberPicker/MemberPicker';
import { useProfile } from 'globals/hooks';
import { formatYouMembers, formatYouTitle } from 'globals/utils/formatYouTitle';

export type TeamDialogFormValues = {
  name: string;
  team_manager: MemberOption | null;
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
  const { control, setValue, watch, getValues } = formData;
  const teamMembers = watch('team_members');
  const [isManagerSelectActive, setIsManagerSelectActive] = useState(false);

  const { profile } = useProfile();

  const formattedAllMembers = formatYouMembers(profile?.id, allMembers);

  const managerOptions: MemberOption[] = formattedAllMembers.map((member) => ({
    label: member.email + formatYouTitle(profile?.id, member.id),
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

  const handleFilter = (
    option: { label: string; value: string; data: MemberOption },
    inputValue: string,
  ) => {
    if (!inputValue) return true;

    return (
      option.data.name?.toLowerCase().includes(inputValue.toLowerCase()) ||
      option.data.email?.toLowerCase().includes(inputValue.toLowerCase())
    );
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
                placeholder="Enter"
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
                placeholder={
                  isManagerSelectActive ? 'Search by name or email' : 'Select'
                }
                isDisabled={readOnly}
                isSearchable={true}
                filterOption={handleFilter}
                onFocus={() => setIsManagerSelectActive(true)}
                onBlur={() => setIsManagerSelectActive(false)}
                styles={{
                  menuList: (base) => ({
                    ...base,
                    maxHeight: '200px',
                  }),
                }}
              />
            </FieldWrapper>
          )}
        />
      </form>
      <MemberPicker
        allMembers={formattedAllMembers}
        selectedMembers={teamMembers}
        onChange={(newMembers) => {
          const currentManager = getValues('team_manager');

          if (currentManager) {
            const isManagerRemoved = newMembers.find(
              (member) => member.value === currentManager.value,
            );

            if (!isManagerRemoved) {
              setValue('team_manager', null, { shouldDirty: true });
            }
          }

          setValue('team_members', newMembers, { shouldDirty: true });
        }}
        readOnly={readOnly}
      />
    </>
  );
}
