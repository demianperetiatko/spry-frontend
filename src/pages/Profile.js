import { Button } from 'components/forms';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from 'globals/apiClient';
import PageHeader from 'components/layout/PageHeader/PageHeader';
import PageContainer from 'components/layout/PageContainer/PageContainer';

const Profile = () => {
  const navigate = useNavigate();
  const handleSignout = async () => {
    await apiClient.get('/auth/logout/');
    navigate('/login');
  };
  return (
    <>
      <PageHeader title="Profile" />
      <PageContainer>
        <Button icon="google-color" onClick={handleSignout}>
          Sign Out
        </Button>
      </PageContainer>
    </>
  );
};

export default Profile;
