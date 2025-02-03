import { Button, Select } from 'components/forms';
import { Member } from 'globals/types/Member';
import React, { useEffect } from 'react';
import styles from './MemberPicker.module.scss';
import { UserChip } from 'components/features';
import Pill from 'components/Pill/Pill';

export type MemberOption = {
  label: string;
  value: number;
  avatar: string | null;
  name: string | null;
  email: string;
  showAvatar?: boolean;
  isManager: boolean;
};

type MemberPickerProps = {
  allMembers: Member[];
  managerId?: number;
  selectedMembers: MemberOption[];
  onChange: (members: MemberOption[]) => void;
};

const TeamMember = ({
  member,
  isManager,
  onRemove,
}: {
  member: MemberOption;
  isManager: boolean;
  onRemove?: (v: number) => void;
}) => {
  return (
    <div key={member.value} className={styles.member}>
      <UserChip
        userName={member?.name}
        email={member.email}
        userPic={member.avatar}
      />
      {isManager && (
        <Pill className={styles.managerPill} label="Manager" color="info" />
      )}
      {!isManager && (
        <Button
          variant="tertiary"
          className={styles.removeButton}
          size="medium"
          icon="RiCloseLine"
          onClick={() => onRemove && onRemove(member.value)}
        />
      )}
    </div>
  );
};

export default function MemberPicker({
  allMembers,
  managerId,
  selectedMembers,
  onChange,
}: MemberPickerProps) {
  const memberOptions: MemberOption[] = allMembers.map((member) => ({
    label: member.email,
    value: member.id,
    avatar: member.photo_url,
    name: member.name,
    email: member.email,
    isManager: member.id === managerId,
    showAvatar: true,
  }));

  // watch for managerId change and add manager to the team
  useEffect(() => {
    if (managerId) {
      // find manager in the memberOptions
      const manager = memberOptions.find(
        (member) => member.value === managerId,
      );
      if (manager) {
        // delete prev manager or user with same id;
        const membersWithoutManager = selectedMembers.filter(
          (member) => !member.isManager && member.value !== managerId,
        );
        onChange([manager, ...membersWithoutManager]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [managerId]);

  const addMembers = (members: MemberOption[]) => {
    onChange(members);
  };

  const removeMember = (memberId: number) => {
    onChange(selectedMembers.filter((member) => member.value !== memberId));
  };

  return (
    <div>
      <p className={styles.title}>Members ({selectedMembers.length})</p>
      <div className={styles.memberPicker}>
        <div className={styles.header}>
          <Select
            options={memberOptions}
            isMulti
            components={{
              DropdownIndicator: null,
            }}
            controlShouldRenderValue={false}
            isClearable={false}
            value={selectedMembers}
            onChange={(members: MemberOption[]) => {
              addMembers(members);
            }}
            menuPosition="fixed"
            placeholder="Search by name or email"
          />
        </div>
        <ul className={styles.membersList}>
          {/* {manager && <TeamMember key={managerId} member={manager} isManager />} */}
          {selectedMembers.map((member) => (
            <TeamMember
              key={member.value}
              member={member}
              isManager={member.isManager}
              onRemove={removeMember}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
