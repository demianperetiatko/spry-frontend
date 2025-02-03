import { useMutation, useQuery } from '@tanstack/react-query';
import { teamsService } from 'globals/services/teamsService';

export const TEAMS_QUERY_KEY = ['teams'];

export const useTeamsList = () => {
  const teamsListQuery = useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: () => {
      return teamsService.getTeamsList().then(({ data }) => data);
    },
    initialData: [],
  });

  const createTeam = useMutation({
    mutationFn: teamsService.createTeam,
    onSuccess: () => {
      teamsListQuery.refetch();
    },
  });

  const editTeam = useMutation({
    mutationFn: teamsService.updateTeam,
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
    editTeam,
  };
};
