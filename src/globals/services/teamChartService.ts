import apiClient from 'globals/apiClient';
import {
  mockChartData,
  mockMeetingsTimeRatioData,
  mockMeetingsByParticipantsData,
  mockTopAttendees,
  mockSummary,
  mockTopOrganizers,
  mockTeamCollaboration,
  mockRecurringMeetings,
} from './mockTeamsData';

export type TeamChartParams = {
  start_date: string;
  end_date: string;
  type: string;
};

export type PlotData = {
  Date: string;
  Recurring: number;
  'One-time': number;
  [key: string]: string | number;
};

export type ChartSummary = {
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

export type TimeRatioData = {
  date: string;
  ratio: number;
};

export type ParticipantData = {
  date: string;
  '1:1': number;
  '3-5': number;
  '6+': number;
};

export type TeamMemberStats = {
  id: number;
  name: string;
  email: string;
  photo_url: string | null;
  time_on_meetings?: number;
  ratio?: number;
  meetings_cost?: number;
  meetings_time_ratio?: number;
  organized_meetings?: number;
  team?: string;
  collaboration_time?: number;
  collaboration_cost?: number;
  attendees?: number;
  cancellation_rate?: number;
  total_time?: number;
  total_cost?: number;
  meeting_name?: string;
  meeting_duration?: number;
  meeting_recurring?: string;
};

export type TeamAnalyticsData = {
  summary: ChartSummary;
  time_and_cost: TimeAndCostData[];
  meetings_time_ratio: TimeRatioData[];
  meetings_by_participants: ParticipantData[];
  member_activity: TeamMemberStats[];
};

export type PeriodType = 'daily' | 'weekly' | 'monthly';

export type InsightType =
  | 'attendees'
  | 'organizers'
  | 'collaboration'
  | 'recurring';

export type SortType =
  | 'mostActive'
  | 'leastActive'
  | 'mostTimeSpent'
  | 'leastTimeSpent'
  | 'mostCancelled';

export type TeamAnalyticsParams = TeamChartParams & {
  team_id?: number;
  insight_type?: InsightType;
  sort_type?: SortType;
};

export type KPIData = {
  name: string;
  title: string;
  value: string;
  change: string;
};

const mockAnalyticsData: TeamAnalyticsData = {
  summary: mockSummary,
  time_and_cost: mockChartData,
  meetings_time_ratio: mockMeetingsTimeRatioData,
  meetings_by_participants: mockMeetingsByParticipantsData,
  member_activity: mockTopAttendees,
};

export const teamChartService = {
  getTeamChartData: (params: TeamChartParams): Promise<PlotData[]> => {
    return apiClient
      .get('/team/chart/', { params })
      .then(({ data }) => data.data);
  },

  getTeamKPI: (
    params: Omit<TeamAnalyticsParams, 'type'>,
  ): Promise<KPIData[]> => {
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

  getTeamTimeRatio: (params: TeamAnalyticsParams): Promise<TimeRatioData[]> => {
    return apiClient
      .get('/analytic/team/meeting/time', { params })
      .then(({ data }) => data.data);
  },

  getTeamParticipantsDistribution: (
    params: TeamAnalyticsParams,
  ): Promise<ParticipantData[]> => {
    return apiClient
      .get('/analytic/team/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getTeamMemberActivity: (
    params: Omit<TeamAnalyticsParams, 'type'> & {
      insight_type?: InsightType;
      sort_type?: SortType;
    },
  ): Promise<TeamMemberStats[]> => {
    const { insight_type = 'attendees' } = params;

    if (insight_type === 'attendees') {
      return Promise.resolve(mockTopAttendees);
    } else if (insight_type === 'organizers') {
      return Promise.resolve(mockTopOrganizers);
    } else if (insight_type === 'collaboration') {
      return Promise.resolve(mockTeamCollaboration);
    } else if (insight_type === 'recurring') {
      return Promise.resolve(mockRecurringMeetings);
    }

    return Promise.resolve(mockTopAttendees);

    // const { insight_type = 'attendees', sort_type = 'mostActive', ...restParams } = params;
    // return apiClient
    //   .get(`/analytic/team/member-activity/${insight_type}/${sort_type}`, { params: restParams })
    //   .then(({ data }) => data.data);
  },
};
