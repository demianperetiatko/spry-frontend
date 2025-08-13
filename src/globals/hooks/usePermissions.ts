import { useMemo } from 'react';
import { useProfile } from 'globals/hooks';
import { Permission } from 'globals/constants/permissions';
import { Profile } from 'globals/services/profileService';

export const hasPermission = (
  profile: Profile | undefined,
  permission: Permission,
): boolean => {
  return profile?.permissions?.includes(permission) ?? false;
};

export const hasAllPermissions = (
  profile: Profile | undefined,
  permissions: Permission[],
): boolean => {
  return permissions.every((permission) => hasPermission(profile, permission));
};

export function usePermissions() {
  const { profile } = useProfile();

  const check = useMemo(
    () => ({
      hasPermission: (permission: Permission) =>
        hasPermission(profile, permission),
      hasAllPermissions: (permissions: Permission[]) =>
        hasAllPermissions(profile, permissions),
    }),
    [profile],
  );

  return check;
}

export function useHasPermission(permission: Permission): boolean {
  const { profile } = useProfile();
  return useMemo(
    () => hasPermission(profile, permission),
    [profile, permission],
  );
}

export default usePermissions;
