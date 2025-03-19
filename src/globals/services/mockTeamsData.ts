import {
  ChartSummary,
  TimeRatioData,
  ParticipantData,
  TeamMemberStats,
  TimeAndCostData,
} from 'globals/services/teamChartService';

export const mockSummary: ChartSummary = {
  total_time: { value: '4,034 h', change: '+12%' },
  avg_time_per_member: { value: '40 h', change: '+12%' },
  total_cost: { value: '$1,234', change: '+12%' },
  avg_cost_per_member: { value: '$2,400', change: '+12%' },
  meetings_count: { value: '123', change: '+12%' },
  meetings_ratio: { value: '55%', change: '+12%' },
  meetings_with_agenda: { value: '55%', change: '+12%' },
};

export const mockChartData: TimeAndCostData[] = [
  {
    date: 'Jun 17 - Jun 23',
    recurring: 50,
    'one-time': 40,
    external: 30,
    avgTimePerMember: 40,
    avgCostPerMember: 20,
  },
  {
    date: 'Jun 24 - Jun 30',
    recurring: 60,
    'one-time': 50,
    external: 40,
    avgTimePerMember: 50,
    avgCostPerMember: 30,
  },
  {
    date: 'Jul 1 - Jul 7',
    recurring: 45,
    'one-time': 55,
    external: 35,
    avgTimePerMember: 45,
    avgCostPerMember: 25,
  },
  {
    date: 'Jul 8 - Jul 14',
    recurring: 70,
    'one-time': 45,
    external: 30,
    avgTimePerMember: 55,
    avgCostPerMember: 35,
  },
  {
    date: 'Jul 15 - Jul 16',
    recurring: 65,
    'one-time': 50,
    external: 35,
    avgTimePerMember: 50,
    avgCostPerMember: 10,
  },
];

export const mockMeetingsTimeRatioData: TimeRatioData[] = [
  { date: 'Jun 17 - Jun 23', ratio: 10 },
  { date: 'Jun 24 - Jun 30', ratio: 30 },
  { date: 'Jul 1 - Jul 7', ratio: 15 },
  { date: 'Jul 8 - Jul 14', ratio: 28 },
  { date: 'Jul 15 - Jul 16', ratio: 27 },
];

export const mockMeetingsByParticipantsData: ParticipantData[] = [
  { date: 'Jun 17 - Jun 23', '1:1': 2, '3-5': 3, '6+': 1 },
  { date: 'Jun 24 - Jun 30', '1:1': 3, '3-5': 2, '6+': 1 },
  { date: 'Jul 1 - Jul 7', '1:1': 2, '3-5': 3, '6+': 1 },
  { date: 'Jul 8 - Jul 14', '1:1': 3, '3-5': 2, '6+': 1 },
  { date: 'Jul 15 - Jul 16', '1:1': 2, '3-5': 3, '6+': 1 },
];

export const mockTopAttendees: TeamMemberStats[] = [
  {
    id: 1,
    name: 'Demian Peretiatko',
    email: 'demian@gmail.com',
    photo_url: null,
    time_on_meetings: '123h',
    ratio: '12%',
  },
  {
    id: 2,
    name: 'Demian Peretiatko',
    email: 'demian@gmail.com',
    photo_url: null,
    time_on_meetings: '123h',
    ratio: '12%',
  },
  {
    id: 3,
    name: 'Demian Peretiatko',
    email: 'demian@gmail.com',
    photo_url: null,
    time_on_meetings: '123h',
    ratio: '12%',
  },
  {
    id: 4,
    name: 'Demian Peretiatko',
    email: 'demian@gmail.com',
    photo_url: null,
    time_on_meetings: '123h',
    ratio: '12%',
  },
  {
    id: 5,
    name: 'Demian Peretiatko',
    email: 'demian@gmail.com',
    photo_url: null,
    time_on_meetings: '123h',
    ratio: '12%',
  },
];
