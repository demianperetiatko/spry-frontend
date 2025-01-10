import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileService } from '../services/profileService';
import { toast } from 'react-toastify';

export const PROFILE_QUERY_KEY = ['profile'];

export default function useProfile() {
  const queryClient = useQueryClient();

  const {
    data: profile,
    isLoading,
    error,
  } = useQuery({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: profileService.getProfile,
  });

  const { mutateAsync: updateProfile } = useMutation({
    mutationFn: profileService.updateProfile,
    onSuccess: (newProfile) => {
      queryClient.setQueryData(PROFILE_QUERY_KEY, newProfile);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const { mutateAsync: logout } = useMutation({
    mutationFn: profileService.logout,
    onSuccess: () => {
      queryClient.setQueryData(PROFILE_QUERY_KEY, null);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const { mutateAsync: deleteAccount } = useMutation({
    mutationFn: profileService.deleteAccount,
    onSuccess: () => {
      queryClient.setQueryData(PROFILE_QUERY_KEY, null);
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  return {
    profile,
    isLoading,
    error,
    updateProfile,
    logout,
    deleteAccount,
  };
}
