import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Divider, Row, PageContainer } from 'components';
import { Button } from 'components/forms';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import { useProfile } from 'globals/hooks';
import ProfileForm from './ProfileForm';

const ProfilePage = () => {
  const { profile, isLoading, updateProfile, logout, deleteAccount } =
    useProfile();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    //TODO: enable when delete user with subscription discussed
    // return;

    await deleteAccount();
    navigate('/login');
  };

  return (
    <>
      <PageHeader title="Profile" />
      <PageContainer>
        <Box m={24} p={20} w={400} border>
          <ProfileForm
            profile={profile}
            isLoading={isLoading}
            updateProfile={updateProfile}
          />
          <Divider m={[20, -20, 20, -20]} />
          <Row gap={12}>
            <Button type="tertiary" onClick={handleLogout}>
              Logout
            </Button>
            <Button type="tertiary" color="error" onClick={handleDeleteAccount}>
              Delete Account
            </Button>
          </Row>
        </Box>
      </PageContainer>
    </>
  );
};

export default ProfilePage;
