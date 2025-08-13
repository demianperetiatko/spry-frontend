import React from 'react';
import { Navigate } from 'react-router-dom';
import { useProfile } from 'globals/hooks';
import { ProfileType } from 'globals/constants/profile';
import { Permission } from 'globals/constants/permissions';
import { hasAllPermissions } from 'globals/hooks/usePermissions';

type CheckAccessProps = {
  allowedProfileTypes?: ProfileType[];
  requiredPermissions?: Permission[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

const CheckAccess: React.FC<CheckAccessProps> = ({
  allowedProfileTypes,
  requiredPermissions,
  children,
  fallback = null,
}) => {
  const { profile } = useProfile();

  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  const hasProfileTypeAccess =
    allowedProfileTypes?.includes(profile.type) ?? true;

  const hasPermissionAccess = requiredPermissions?.length
    ? hasAllPermissions(profile, requiredPermissions)
    : true;

  return hasProfileTypeAccess && hasPermissionAccess ? (
    <>{children}</>
  ) : (
    <>{fallback}</>
  );
};

export default CheckAccess;
