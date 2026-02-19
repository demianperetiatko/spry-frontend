import { useMemo } from 'react';
import { Permission } from 'globals/constants/permissions';
import { useUserOrganizations } from './useUserOrganizations';
import { Organization } from '../services/userOrganizationsService';

export const hasPermission = (
  organization: Organization | undefined,
  permission: Permission,
): boolean => {
  return organization?.permissions?.includes(permission) ?? false;
};

export const hasAllPermissions = (
  organization: Organization | undefined,
  permissions: Permission[],
): boolean => {
  return permissions.every((permission) =>
    hasPermission(organization, permission),
  );
};

export function usePermissions() {
  const { data: organizations = [] } = useUserOrganizations();
  const organization = organizations[0] || undefined;

  const check = useMemo(
    () => ({
      hasPermission: (permission: Permission) =>
        hasPermission(organization, permission),
      hasAllPermissions: (permissions: Permission[]) =>
        hasAllPermissions(organization, permissions),
    }),
    [organization],
  );

  return check;
}

export function useHasPermission(permission: Permission): boolean {
  const { data: organizations = [] } = useUserOrganizations();
  const organization = organizations[0] || undefined;
  return useMemo(
    () => hasPermission(organization, permission),
    [organization, permission],
  );
}

export default usePermissions;
