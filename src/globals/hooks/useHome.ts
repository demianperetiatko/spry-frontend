import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Meeting, TimeSlot } from 'globals/services/homeService';
import { homeService } from 'globals/services/homeService';
import { agendaService } from 'globals/services/agendaService';
import { generateTimeSlots } from 'globals/services/mockHomeData';
import { generateMeetings } from 'globals/services/mockHomeData';

export const MEETINGS_QUERY_KEY = 'meetings';

type MeetingsResponse = {
  meetings: Meeting[];
  timeSlots: TimeSlot[];
};

const mockMeetings: Meeting[] = generateMeetings(2, 3);

const mockTimeSlots: TimeSlot[] = generateTimeSlots(3);

const HOME_QUERY_KEY = 'home';

export const HOME_QUERY_KEYS = {
  kpi: [HOME_QUERY_KEY, 'homeKPI'],
  timeSlots: [HOME_QUERY_KEY, 'homeTimeSlots'],
  meetings: [HOME_QUERY_KEY, 'homeMeetings'],
} as const;

const fetchHomeData = async (): Promise<MeetingsResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    meetings: mockMeetings,
    timeSlots: mockTimeSlots,
  };
};

export const useHome = () => {
  const queryClient = useQueryClient();

  const refreshAllHomeCharts = () => {
    queryClient.refetchQueries({
      queryKey: [HOME_QUERY_KEY],
      force: true,
    });
  };

  const homeKPIQuery = useQuery({
    queryKey: HOME_QUERY_KEYS.kpi,
    queryFn: () => homeService.getKPI(),
  });

  const timeSlotsQuery = useQuery({
    queryKey: HOME_QUERY_KEYS.timeSlots,
    queryFn: () => fetchHomeData().then((res) => res.timeSlots),
  });

  const reserveSlotsQuery = useMutation({
    mutationFn: homeService.reserveTimeSlots,
    onSuccess: () => {
      timeSlotsQuery.refetch();
    },
  });

  const meetingsQuery = useQuery({
    queryKey: HOME_QUERY_KEYS.meetings,
    queryFn: () =>
      fetchHomeData().then((res) => ({
        meetings: res.meetings,
        noAgendaPercent: Math.random() * 100,
        noMeetings: false,
      })),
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
