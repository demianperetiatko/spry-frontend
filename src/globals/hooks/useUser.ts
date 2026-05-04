import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_STALE_TIME } from '../constants';
import { userService } from '../services/userService';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';

export const USER_QUERY_KEY = 'user_data';

export const useUser = () => {
  const query = useQuery({
    queryKey: [USER_QUERY_KEY],
    queryFn: () => userService.getUser(),
    staleTime: QUERY_STALE_TIME,
    enabled: true,
  });

  const { selectedOrgId } = useSelectedOrganizationId();

  const organization = useMemo(() => {
    const userData = query.data;
    if (!userData?.organizations) return undefined;

    return (
      userData.organizations.find(
        (org) => (org.organization_id || org.id) === selectedOrgId,
      ) ||
      userData.organizations[0] ||
      undefined
    );
  }, [query.data, selectedOrgId]);

  return {
    ...query,
    organization,
  };
};
