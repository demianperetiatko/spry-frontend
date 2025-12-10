import { Button, Select } from 'components/forms';
import { Member } from 'globals/types/Member';
import React, { useMemo, useState, useEffect } from 'react';
import styles from './MemberPicker.module.scss';
import { UserChip } from 'components/features';
import Pill from 'components/Pill/Pill';
import classNames from 'classnames';
import { formatYouTitle } from 'globals/utils/formatYouTitle';
import { useProfile } from 'globals/hooks';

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
  selectedMembers: MemberOption[];
  onChange: (members: MemberOption[]) => void;
  readOnly?: boolean;
};

const TeamMember = ({
  member,
  isManager,
  onRemove,
  readOnly,
}: {
  member: MemberOption;
  isManager: boolean;
  onRemove?: (v: number) => void;
  readOnly?: boolean;
}) => {
  return (
    <div key={member.value} className={styles.member}>
      <UserChip
        userName={member?.name}
        email={member.email}
        userPic={member.avatar}
      />
      {isManager && (
        <Pill
          className={classNames(
            styles.managerPill,
            !member.name && styles.centered,
          )}
          label="Manager"
          color="info"
        />
      )}
      {!readOnly && (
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
  selectedMembers,
  onChange,
  readOnly = false,
}: MemberPickerProps) {
  const [isSelectActive, setIsSelectActive] = useState(false);
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const { profile } = useProfile();

  const memberOptions: MemberOption[] = allMembers.map((member) => ({
    label: member.email + formatYouTitle(profile?.id, member.id),
    value: member.id,
    avatar: member.photo_url,
    name: member.name,
    email: member.email,
    isManager: false,
    showAvatar: true,
  }));

  const addMembers = (members: MemberOption[]) => {
    onChange(members);
  };

  const removeMember = (memberId: number) => {
    onChange(selectedMembers.filter((member) => member.value !== memberId));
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

  useEffect(() => {
    if (isSelectActive) {
      setMenuIsOpen(true);
    }
  }, [isSelectActive]);

  const sortedMembers = useMemo(() => {
    return selectedMembers.sort((a, b) => {
      if (a.isManager) return -1;
      if (b.isManager) return 1;
      return 0;
    });
  }, [selectedMembers]);

  return (
    <div>
      <p className={styles.title}>Members ({selectedMembers.length})</p>
      <div className={styles.memberPicker}>
        {!readOnly && (
          <div className={styles.header}>
            {!isSelectActive ? (
              <Button
                variant="secondary"
                icon="RiAddLine"
                onClick={() => setIsSelectActive(true)}
              >
                Add
              </Button>
            ) : (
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
                onBlur={() => {
                  setIsSelectActive(false);
                  setMenuIsOpen(false);
                }}
                onMenuClose={() => {
                  setIsSelectActive(false);
                  setMenuIsOpen(false);
                }}
                menuIsOpen={menuIsOpen}
                menuPosition="fixed"
                placeholder="Search by name or email"
                isSearchable={true}
                filterOption={handleFilter}
                autoFocus
                styles={{
                  menuList: (base) => ({
                    ...base,
                    maxHeight: '200px',
                  }),
                }}
              />
            )}
          </div>
        )}
        <ul className={styles.membersList}>
          {sortedMembers.map((member) => (
            <TeamMember
              key={member.value}
              member={member}
              isManager={member.isManager}
              onRemove={removeMember}
              readOnly={readOnly}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
