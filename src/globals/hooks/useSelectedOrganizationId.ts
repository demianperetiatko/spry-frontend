import { useQuery, useQueryClient } from '@tanstack/react-query';
import { setGlobalOrganizationId, getGlobalOrganizationId } from '../apiClient';

export const SELECTED_ORG_KEY = ['selectedOrganizationId'];

export const useSelectedOrganizationId = (): {
  selectedOrgId: string | undefined;
  setSelectedOrgId: (id: string) => void;
} => {
  const queryClient = useQueryClient();

  const { data: selectedOrgId } = useQuery<string | undefined>({
    queryKey: SELECTED_ORG_KEY,
    queryFn: () => getGlobalOrganizationId(),
    staleTime: Infinity,
    // Ensure we always have the latest value from either cache or global state
    initialData: () =>
      queryClient.getQueryData<string>(SELECTED_ORG_KEY) ||
      getGlobalOrganizationId(),
  });

  const setSelectedOrgId = (id: string) => {
    // 1. Update React Query cache (for reactive UI)
    queryClient.setQueryData(SELECTED_ORG_KEY, id);

    // 2. Update global apiClient state (for future API calls)
    setGlobalOrganizationId(id);

    // 3. Invalidate other queries to fetch new data,
    queryClient.invalidateQueries({
      predicate: (query) => query.queryKey[0] !== SELECTED_ORG_KEY[0],
    });
  };

  return {
    selectedOrgId:
      (selectedOrgId as string | undefined) ?? getGlobalOrganizationId(),
    setSelectedOrgId,
  };
};
