import { useQuery } from '@tanstack/react-query';
import { userOrganizationsService } from 'globals/services/userOrganizationsService';

export const USER_ORGANIZATIONS_QUERY_KEY = 'user_organizations';

export const useUserOrganizations = () => {
  const userOrganizationsQuery = useQuery({
    queryKey: [USER_ORGANIZATIONS_QUERY_KEY],
    queryFn: () => userOrganizationsService.getUserOrganizations(),
  });

  return {
    ...userOrganizationsQuery,
    data: userOrganizationsQuery.data?.data || [],
  };
};
