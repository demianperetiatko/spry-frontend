import { Button } from 'components/forms';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from 'globals/apiClient';

const Settings = () => {
  const navigate = useNavigate();
  const handleSignout = async () => {
    await apiClient.get('/auth/logout/');
    navigate('/login');
  };
  return (
    <>
      <p>Settings</p>
      <div>
        <Button icon="google-color" onClick={handleSignout}>
          Sign Out
        </Button>
      </div>
    </>
  );
};

export default Settings;
