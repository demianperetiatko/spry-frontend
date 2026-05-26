import React from 'react';
import { useNavigate } from 'react-router-dom';
import ButtonWithDropDown from 'components/forms/Button/ButtonWithDropDown';
import { UserChip } from 'components/features';
import { useProfile } from 'globals/hooks';

const ProfileItem = () => {
  const { profile, logout } = useProfile();
  const navigate = useNavigate();

  const handleSelect = async (value: string) => {
    if (value === 'Logout') {
      await logout();
      navigate('/login');
    } else if (value === 'Settings') {
      navigate('/settings/profile');
    }
  };

  return (
    <ButtonWithDropDown
      variant="secondary"
      size="medium"
      options={[
        { value: 'Settings', label: 'Profile settings' },
        { value: 'Logout', label: 'Logout' },
      ]}
      onSelect={handleSelect}
      className="h-9.5 pr-2.5 pl-2 w-47 flex justify-start bg-transparent max-w-full hover:bg-neutral-25 hover:rounded-lg"
      align="left"
      direction="up"
      menuMinWidth={192}
    >
      <UserChip
        userName={profile?.name}
        userPic={profile?.photo_url}
        size="small"
        className="w-full pr-5"
      />
    </ButtonWithDropDown>
  );
};

export default ProfileItem;
