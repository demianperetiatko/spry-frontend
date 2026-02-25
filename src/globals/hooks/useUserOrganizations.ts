import { useQuery } from '@tanstack/react-query';
import { QUERY_STALE_TIME } from '../constants';
import { userOrganizationsService } from '../services/userOrganizationsService';

export const USER_ORGANIZATIONS_QUERY_KEY = 'user_organizations';

export const useUserOrganizations = () => {
  return useQuery({
    queryKey: [USER_ORGANIZATIONS_QUERY_KEY],
    queryFn: () => userOrganizationsService.getUserOrganizations(),
    staleTime: QUERY_STALE_TIME,
    select: (response) => {
      return Array.isArray(response) ? response : response.data;
    },
    enabled: true,
  });
};
