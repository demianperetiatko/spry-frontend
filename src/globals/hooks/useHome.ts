import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { homeService } from 'globals/services/homeService';
import { agendaService } from 'globals/services/agendaService';
import { QUERY_STALE_TIME } from 'globals/constants';

const HOME_QUERY_KEY = 'home';

export const HOME_QUERY_KEYS = {
  kpi: [HOME_QUERY_KEY, 'homeKPI'],
  timeSlots: [HOME_QUERY_KEY, 'homeTimeSlots'],
  meetings: [HOME_QUERY_KEY, 'homeMeetings'],
} as const;

export const useHome = () => {
  const queryClient = useQueryClient();

  const refreshAllHomeCharts = () => {
    queryClient.refetchQueries({
      queryKey: [HOME_QUERY_KEY],
    });
  };

  const homeKPIQuery = useQuery({
    queryKey: HOME_QUERY_KEYS.kpi,
    queryFn: () => homeService.getKPI(),
    staleTime: QUERY_STALE_TIME,
  });

  const timeSlotsQuery = useQuery({
    queryKey: HOME_QUERY_KEYS.timeSlots,
    queryFn: () => homeService.getTimeSlots(),
    staleTime: QUERY_STALE_TIME,
  });

  const reserveSlotsQuery = useMutation({
    mutationFn: homeService.reserveTimeSlots,
    onSuccess: () => {
      timeSlotsQuery.refetch();
    },
  });

  const meetingsQuery = useQuery({
    queryKey: HOME_QUERY_KEYS.meetings,
    queryFn: () => agendaService.getMeetingsWithoutAgenda(),
    staleTime: QUERY_STALE_TIME,
  });

  const addAgendaQuery = useMutation({
    mutationFn: agendaService.addAgenda,
    onSuccess: async () => {
      meetingsQuery.refetch();
    },
  });

  const requestAgendaQuery = useMutation({
    mutationFn: agendaService.requestAgenda,
    onSuccess: async () => {
      meetingsQuery.refetch();
    },
  });

  return {
    homeKPIQuery,
    timeSlotsQuery,
    meetingsQuery,
    addAgendaQuery,
    requestAgendaQuery,
    reserveSlotsQuery,
    refreshAllHomeCharts,
  };
};
