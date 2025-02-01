import { Button, Select } from 'components/forms';
import { Member } from 'globals/types/Member';
import React, { useEffect, useMemo } from 'react';
import styles from './MemberPicker.module.scss';
import { UserChip } from 'components/features';
import Pill from 'components/Pill/Pill';
import { ParsedMember } from 'globals/services/teamsService';

type MemberOption = {
  label: string;
  value: number;
  avatar: string | null;
  name: string | null;
  email: string;
};

type MemberPickerProps = {
  allMembers: Member[];
  managerId?: number;
  onChange: (members: ParsedMember[]) => void;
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
  onChange,
}: MemberPickerProps) {
  const [selectedMembers, setSelectedMembers] = React.useState<MemberOption[]>(
    [],
  );

  // return parsed members on change
  useEffect(() => {
    const parsedMembers = selectedMembers.map((member) => ({
      member_id: member.value,
      type: 'member',
    }));
    if (managerId) {
      parsedMembers.push({ member_id: managerId, type: 'manager' });
    }
    onChange(parsedMembers as ParsedMember[]);
  }, [selectedMembers, managerId, onChange]);

  const memberOptions: MemberOption[] = allMembers
    .filter((member) => member.id !== managerId)
    .map((member) => ({
      label: member.email,
      value: member.id,
      avatar: member.photo_url,
      name: member.name,
      email: member.email,
    }));

  const addMembers = (members: MemberOption[]) => {
    setSelectedMembers(members);
  };

  const removeMember = (memberId: number) => {
    setSelectedMembers(
      selectedMembers.filter((member) => member.value !== memberId),
    );
  };

  const manager = useMemo(() => {
    const managerMember = allMembers.find((member) => member.id === managerId);
    if (managerMember) {
      return {
        label: managerMember.email,
        value: managerMember.id,
        avatar: managerMember.photo_url,
        name: managerMember.name,
        email: managerMember.email,
      };
    }
    return null;
  }, [managerId, allMembers]);

  const membersWithoutManager = selectedMembers.filter(
    (member) => member.value !== managerId,
  );

  const totalMemberCount = membersWithoutManager.length + (manager ? 1 : 0);

  return (
    <div>
      <p className={styles.title}>Members ({totalMemberCount})</p>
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
          {manager && <TeamMember key={managerId} member={manager} isManager />}
          {membersWithoutManager.map((member) => (
            <TeamMember
              key={member.value}
              member={member}
              isManager={false}
              onRemove={removeMember}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
