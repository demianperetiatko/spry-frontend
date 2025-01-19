import { useMutation, useQuery } from '@tanstack/react-query';
import { teamsService } from 'globals/services/teamsService';

export const TEAMS_QUERY_KEY = ['teams'];

export const useTeams = () => {
  const teamsList = useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: () => teamsService.getTeams(),
    initialData: {
      data: [],
      total_count: 0,
    },
  });

  const createTeam = useMutation({
    mutationFn: teamsService.createTeam,
    onSuccess: () => {
      teamsList.refetch();
    },
  });

  const deleteTeam = useMutation({
    mutationFn: teamsService.deleteTeam,
    onSuccess: () => {
      teamsList.refetch();
    },
  });

  return {
    teamsList,
    createTeam,
    deleteTeam,
  };
};
