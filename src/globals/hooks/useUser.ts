import { useQuery } from '@tanstack/react-query';
import { QUERY_STALE_TIME } from '../constants';
import { userService } from '../services/userService';

export const USER_QUERY_KEY = 'user_data';

export const useUser = () => {
  return useQuery({
    queryKey: [USER_QUERY_KEY],
    queryFn: () => userService.getUser(),
    staleTime: QUERY_STALE_TIME,
    enabled: true,
  });
};
