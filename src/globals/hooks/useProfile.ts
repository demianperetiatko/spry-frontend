import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { profileService } from '../services/profileService';
import { authService } from 'globals/services/authService';

export const PROFILE_QUERY_KEY = ['profile'];
export const COST_SETTINGS_QUERY_KEY = ['costSettings'];

export default function useProfile() {
  const queryClient = useQueryClient();

  const profile = useQuery({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: profileService.getProfile,
    enabled: !queryClient.getQueryData(PROFILE_QUERY_KEY),
  });

  if (profile.error) {
    toast.error(profile.error.message);
  }

  const costSettings = useQuery({
    queryKey: COST_SETTINGS_QUERY_KEY,
    queryFn: profileService.getCostSettings,
  });

  if (costSettings.error) {
    toast.error(costSettings.error.message);
  }

  const { mutateAsync: updateProfile } = useMutation({
    mutationFn: profileService.updateProfile,
    onSuccess: () => {
      profile.refetch();
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const { mutateAsync: updateCostSettings } = useMutation({
    mutationFn: profileService.updateCostSettings,
    onSuccess: () => {
      costSettings.refetch();
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const { mutateAsync: logout } = useMutation({
    mutationFn: authService.logout,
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
    profile: profile.data,
    costSettings: costSettings.data,
    isPending: profile.isPending,
    errors: {
      profile: profile.error,
      costSettings: costSettings.error,
    },
    updateProfile,
    updateCostSettings,
    logout,
    deleteAccount,
  };
}
