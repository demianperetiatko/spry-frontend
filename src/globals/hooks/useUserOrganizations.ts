import { useQuery } from '@tanstack/react-query';
import { QUERY_STALE_TIME } from '../constants';
import { userOrganizationsService } from '../services/userOrganizationsService';

const USER_ORGANIZATIONS_QUERY_KEY = 'user_organizations';

export const useUserOrganizations = () => {
  const organizations = useQuery({
    queryKey: [USER_ORGANIZATIONS_QUERY_KEY],
    queryFn: () => userOrganizationsService.getUserOrganizations(),
    staleTime: QUERY_STALE_TIME,
    enabled: true,
  });

  return {
    organizations: organizations.data || [],
  };
};
