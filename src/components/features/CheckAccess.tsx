import React from 'react';
import { Navigate } from 'react-router-dom';
import { useProfile } from 'globals/hooks';
import { ProfileType } from 'globals/services/profileService';

type CheckAccessProps = {
  allowedProfileTypes?: ProfileType[];
  children: React.ReactNode;
};

const CheckAccess: React.FC<CheckAccessProps> = ({
  allowedProfileTypes,
  children,
}) => {
  const { profile } = useProfile();

  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  const hasAccess = allowedProfileTypes?.includes(profile?.type);

  if (allowedProfileTypes && !hasAccess) {
    return null;
  }

  return <>{children}</>;
};

export default CheckAccess;
