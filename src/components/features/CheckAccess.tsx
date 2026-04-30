import React from 'react';
import { Navigate } from 'react-router-dom';
import { ProfileType } from 'globals/constants/profile';
import { Permission } from 'globals/constants/permissions';
import { hasAllPermissions } from 'globals/hooks/usePermissions';
import { useUser } from 'globals/hooks/useUser';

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
  const { data: userResponse, isLoading } = useUser();
  const userData = (userResponse as any)?.data || userResponse;
  const organizations = userData?.organizations || [];
  const organization = organizations[0] || undefined;

  if (isLoading) {
    return null;
  }

  if (!organization) {
    return <>{fallback}</>;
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
