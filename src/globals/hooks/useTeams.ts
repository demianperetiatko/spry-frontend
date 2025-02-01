import { useMutation, useQuery } from '@tanstack/react-query';
import { teamsService } from 'globals/services/teamsService';

export const TEAMS_QUERY_KEY = ['teams'];

export const useTeams = () => {
  const teamsListQuery = useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: () => {
      return teamsService.getTeams().then(({ data }) => data);
    },
    initialData: [],
  });

  const createTeam = useMutation({
    mutationFn: teamsService.createTeam,
    onSuccess: () => {
      teamsListQuery.refetch();
    },
  });

  const deleteTeam = useMutation({
    mutationFn: teamsService.deleteTeam,
    onSuccess: () => {
      teamsListQuery.refetch();
    },
  });

  return {
    teamsListQuery,
    createTeam,
    deleteTeam,
  };
};
