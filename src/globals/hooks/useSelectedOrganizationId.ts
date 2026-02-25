import { useQuery } from '@tanstack/react-query';
import { useUserOrganizations } from './useUserOrganizations';

export const SELECTED_ORG_KEY = ['selectedOrganizationId'];

export const useSelectedOrganizationId = () => {
  const { data: organizations = [] } = useUserOrganizations();

  return useQuery({
    queryKey: SELECTED_ORG_KEY,
    queryFn: () => organizations[0]?.organization_id,
    enabled: organizations.length > 0,
    staleTime: Infinity,
  });
};
