import React from 'react';
import { Navigate } from 'react-router-dom';
import { useProfile } from 'globals/hooks';
import { ProfileType } from 'globals/constants/profile';
import { Permission } from 'globals/constants/permissions';
import { hasAllPermissions } from 'globals/hooks/usePermissions';
import { useUserOrganizations } from '../../globals/hooks/useUserOrganizations';

type CheckAccessProps = {
  allowedProfileTypes?: ProfileType[];
  requiredPermissions?: Permission[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

const CheckAccess = ({
  allowedProfileTypes,
  requiredPermissions,
  children,
  fallback = null,
}: CheckAccessProps) => {
  const { data: organizations = [] } = useUserOrganizations();
  const organization = organizations[0] || undefined;

  if (!organization) {
    return <Navigate to="/login" replace />;
  }

  const hasProfileTypeAccess =
    allowedProfileTypes?.includes(organization.role) ?? true;

  const hasPermissionAccess = requiredPermissions?.length
    ? hasAllPermissions(organization, requiredPermissions)
    : true;

  return hasProfileTypeAccess && hasPermissionAccess ? (
    <>{children}</>
  ) : (
    <>{fallback}</>
  );
};

export default CheckAccess;
