import {
  TeamKPI,
  TeamTimeAndCost,
  TeamTimeRatio,
  TeamParticipants,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightCollaboration,
  TeamInsightRecurringMeetings,
} from 'globals/services/teamChartServiceTypes';

export const mockSummary: TeamKPI[] = [
  { name: 'total_time', title: 'Total time', value: '4,034 h', change: '+12%' },
  {
    name: 'avg_time_per_member',
    title: 'Avg. time per member',
    value: '40 h',
    change: '+12%',
  },
  { name: 'total_cost', title: 'Total cost', value: '$1,234', change: '+12%' },
  {
    name: 'avg_cost_per_member',
    title: 'Avg. cost per member',
    value: '$2,400',
    change: '+12%',
  },
  {
    name: 'meetings_count',
    title: 'Meetings count',
    value: '123',
    change: '+12%',
  },
  {
    name: 'meetings_ratio',
    title: 'Meetings ratio',
    value: '55%',
    change: '+12%',
  },
  {
    name: 'meetings_with_agenda',
    title: 'Meetings with agenda',
    value: '55%',
    change: '+12%',
  },
];

export const mockChartData: TeamTimeAndCost[] = [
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

export const mockMeetingsTimeRatioData: TeamTimeRatio[] = [
  { date: 'Jun 17 - Jun 23', ratio: 10 },
  { date: 'Jun 24 - Jun 30', ratio: 30 },
  { date: 'Jul 1 - Jul 7', ratio: 15 },
  { date: 'Jul 8 - Jul 14', ratio: 28 },
  { date: 'Jul 15 - Jul 16', ratio: 27 },
];

export const mockMeetingsByParticipantsData: TeamParticipants[] = [
  { date: 'Jun 17 - Jun 23', '1:1': 2, '3-5': 3, '6+': 1 },
  { date: 'Jun 24 - Jun 30', '1:1': 3, '3-5': 2, '6+': 1 },
  { date: 'Jul 1 - Jul 7', '1:1': 2, '3-5': 3, '6+': 1 },
  { date: 'Jul 8 - Jul 14', '1:1': 3, '3-5': 2, '6+': 1 },
  { date: 'Jul 15 - Jul 16', '1:1': 2, '3-5': 3, '6+': 1 },
];

export const mockTopAttendees: TeamInsightAttendees[] = [
  {
    member: {
      id: 1,
      name: 'Demian Peretiatko 1',
      email: 'demian1@gmail.com',
      photo_url: null,
    },
    time_on_meetings: 123,
    meetings_cost: 550,
    meetings_time_ratio: 0.35,
  },
  {
    member: {
      id: 2,
      name: 'Demian Peretiatko 2',
      email: 'demian2@gmail.com',
      photo_url: null,
    },
    time_on_meetings: 73,
    meetings_cost: 320,
    meetings_time_ratio: 0.25,
  },
  {
    member: {
      id: 3,
      name: 'Demian Peretiatko 3',
      email: 'demian3@gmail.com',
      photo_url: null,
    },
    time_on_meetings: 63,
    meetings_cost: 280,
    meetings_time_ratio: 0.22,
  },
  {
    member: {
      id: 4,
      name: 'Demian Peretiatko 4',
      email: 'demian4@gmail.com',
      photo_url: null,
    },
    time_on_meetings: 13,
    meetings_cost: 120,
    meetings_time_ratio: 0.08,
  },
  {
    member: {
      id: 5,
      name: 'Demian Peretiatko 5',
      email: 'demian5@gmail.com',
      photo_url: null,
    },
    time_on_meetings: 123,
    meetings_cost: 550,
    meetings_time_ratio: 0.35,
  },
];

export const mockTopOrganizers: TeamInsightOrganizers[] = [
  {
    manager: {
      id: 1,
      name: 'Demian Peretiatko 1',
      email: 'demian1@gmail.com',
      photo_url: null,
    },
    organized_meetings: 15,
  },
  {
    manager: {
      id: 2,
      name: 'Demian Peretiatko 2',
      email: 'demian2@gmail.com',
      photo_url: null,
    },
    organized_meetings: 12,
  },
  {
    manager: {
      id: 3,
      name: 'Demian Peretiatko 3',
      email: 'demian3@gmail.com',
      photo_url: null,
    },
    organized_meetings: 10,
  },
  {
    manager: {
      id: 4,
      name: 'Demian Peretiatko 4',
      email: 'demian4@gmail.com',
      photo_url: null,
    },
    organized_meetings: 8,
  },
  {
    manager: {
      id: 5,
      name: 'Demian Peretiatko 5',
      email: 'demian5@gmail.com',
      photo_url: null,
    },
    organized_meetings: 7,
  },
];

export const mockTeamCollaboration: TeamInsightCollaboration[] = [
  {
    manager: {
      id: 1,
      name: 'Demian Peretiatko 1',
      email: 'demian1@gmail.com',
      photo_url: null,
    },
    team_name: 'Engineering',
    collaboration_time: 45,
    collaboration_cost: 780,
  },
  {
    manager: {
      id: 2,
      name: 'Demian Peretiatko 2',
      email: 'demian2@gmail.com',
      photo_url: null,
    },
    team_name: 'Product',
    collaboration_time: 35,
    collaboration_cost: 600,
  },
  {
    manager: {
      id: 3,
      name: 'Demian Peretiatko 3',
      email: 'demian3@gmail.com',
      photo_url: null,
    },
    team_name: 'Design',
    collaboration_time: 30,
    collaboration_cost: 520,
  },
  {
    manager: {
      id: 4,
      name: 'Demian Peretiatko 4',
      email: 'demian4@gmail.com',
      photo_url: null,
    },
    team_name: 'Marketing',
    collaboration_time: 25,
    collaboration_cost: 430,
  },
  {
    manager: {
      id: 5,
      name: 'Demian Peretiatko 5',
      email: 'demian5@gmail.com',
      photo_url: null,
    },
    team_name: 'Sales',
    collaboration_time: 20,
    collaboration_cost: 350,
  },
];

export const mockRecurringMeetings: TeamInsightRecurringMeetings[] = [
  {
    attendees: 8,
    cancellation_rate: 0.15,
    total_time: 180,
    total_cost: 2400,
    meeting: {
      name: 'Engineering Weekly Sync',
      duration: 60,
      recurring: 'Weekly',
    },
  },
  {
    attendees: 12,
    cancellation_rate: 0.08,
    total_time: 120,
    total_cost: 1800,
    meeting: {
      name: 'Sprint Planning',
      duration: 45,
      recurring: 'Weekly',
    },
  },
  {
    attendees: 6,
    cancellation_rate: 0.1,
    total_time: 90,
    total_cost: 1200,
    meeting: {
      name: 'Design Review',
      duration: 30,
      recurring: 'Daily',
    },
  },
  {
    attendees: 5,
    cancellation_rate: 0.12,
    total_time: 60,
    total_cost: 900,
    meeting: {
      name: 'Campaign Status Update',
      duration: 25,
      recurring: 'Weekly',
    },
  },
  {
    attendees: 7,
    cancellation_rate: 0.05,
    total_time: 45,
    total_cost: 750,
    meeting: {
      name: 'Sales Pipeline Review',
      duration: 50,
      recurring: 'Bi-weekly',
    },
  },
];
