import apiClient from 'globals/apiClient';
import {
  mockTopAttendees,
  mockTopOrganizers,
  mockTeamCollaboration,
  mockRecurringMeetings,
} from './mockTeamsData';

export type TeamAnalyticsPeriodParams = {
  start_date: string;
  end_date: string;
};

export type PlotData = {
  Date: string;
  Recurring: number;
  'One-time': number;
  [key: string]: string | number;
};

export type TeamKPI = {
  total_time: { value: string; change: string };
  avg_time_per_member: { value: string; change: string };
  total_cost: { value: string; change: string };
  avg_cost_per_member: { value: string; change: string };
  meetings_count: { value: string; change: string };
  meetings_ratio: { value: string; change: string };
  meetings_with_agenda: { value: string; change: string };
};

export type TimeAndCostData = {
  date: string;
  recurring: number;
  'one-time': number;
  external: number;
  avgTimePerMember: number;
  avgCostPerMember: number;
};

export type TeamTimeRatioData = {
  date: string;
  ratio: number;
};

export type TeamParticipantDistributionData = {
  date: string;
  [key: string]: string | number;
};

type TeamMember = {
  id: number;
  name: string;
  email: string;
  photo_url: string | null;
};

export type TeamInsightAttendees = {
  member: TeamMember;
  time_on_meetings: number;
  meetings_cost?: number;
  meetings_time_ratio: number;
};

export type TeamInsightOrganizers = {
  manager: TeamMember;
  organized_meetings?: number;
};

export type TeamInsightCollaboration = {
  team_name: string;
  manager: TeamMember;
  collaboration_time: number;
  collaboration_cost?: number;
};

type RecurringMeeting = {
  name: string;
  duration: number;
  recurring: string;
};

export type TeamInsightRecurringMeetings = {
  meeting: RecurringMeeting;
  attendees: number;
  cancellation_rate: number;
  total_time: number;
  total_cost?: number;
};

export type TeamAnalyticsData = {
  KPI: TeamKPI;
  timeAndCost: TimeAndCostData[];
  meetingsTimeRatio: TeamTimeRatioData[];
  meetingsByParticipants: TeamParticipantDistributionData[];
  memberActivity: {
    attendees: TeamInsightAttendees[];
    organizers: TeamInsightOrganizers[];
    collaboration: TeamInsightCollaboration[];
    recurringMeetings: TeamInsightRecurringMeetings[];
  };
};

export type TeamPeriodType = 'daily' | 'weekly' | 'monthly';

export type TeamInsightType =
  | 'attendees'
  | 'organizers'
  | 'collaboration'
  | 'recurringMeetings';

export type TeamSortType =
  | 'mostActive'
  | 'leastActive'
  | 'mostTimeSpent'
  | 'leastTimeSpent'
  | 'mostCancelled';

export type TeamAnalyticsParams = TeamAnalyticsPeriodParams & {
  team_id?: number;
  insight_type?: TeamInsightType;
  sort_type?: TeamSortType;
};

export type KPIData = {
  name: string;
  title: string;
  value: string;
  change: string;
};

export const teamChartService = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),
  getTeamChartData: (
    params: TeamAnalyticsPeriodParams,
  ): Promise<PlotData[]> => {
    return apiClient
      .get('/team/chart/', { params })
      .then(({ data }) => data.data);
  },

  getTeamKPI: (params: TeamAnalyticsParams): Promise<KPIData[]> => {
    return apiClient
      .get('/analytic/team/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeAndCost: (
    params: TeamAnalyticsParams,
  ): Promise<TimeAndCostData[]> => {
    return apiClient
      .get('/analytic/team/meeting', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeRatio: (
    params: TeamAnalyticsParams,
  ): Promise<TeamTimeRatioData[]> => {
    return apiClient
      .get('/analytic/team/meeting/time', { params })
      .then(({ data }) => data.data);
  },

  getTeamParticipantsDistribution: (
    params: TeamAnalyticsParams,
  ): Promise<TeamParticipantDistributionData[]> => {
    return apiClient
      .get('/analytic/team/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getTeamMemberActivity: (
    params: TeamAnalyticsParams & {
      insight_type?: TeamInsightType;
      sort_type?: TeamSortType;
    },
  ): Promise<
    | TeamInsightAttendees[]
    | TeamInsightOrganizers[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[]
  > => {
    const { insight_type = 'attendees' } = params;

    // switch (insight_type) {
    //   case 'attendees':
    //     return Promise.resolve(mockTopAttendees);
    //   case 'organizers':
    //     return Promise.resolve(mockTopOrganizers);
    //   case 'collaboration':
    //     return Promise.resolve(mockTeamCollaboration);
    //   case 'recurringMeetings':
    //     return Promise.resolve(mockRecurringMeetings);
    // }

    return teamChartService.delay(4500).then(() => {
      switch (insight_type) {
        case 'attendees':
          return mockTopAttendees;
        case 'organizers':
          return mockTopOrganizers;
        case 'collaboration':
          return mockTeamCollaboration;
        case 'recurringMeetings':
          return mockRecurringMeetings;
      }
    });

    // const { insight_type = 'attendees', sort_type = 'mostActive', ...restParams } = params;
    // return apiClient
    //   .get(`/analytic/team/member-activity/${insight_type}/${sort_type}`, { params: restParams })
    //   .then(({ data }) => data.data);
  },
};
