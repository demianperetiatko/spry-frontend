import apiClient from 'globals/apiClient';
import {
  mockChartData,
  mockMeetingsTimeRatioData,
  mockMeetingsByParticipantsData,
  mockTopAttendees,
  mockSummary,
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
  time_on_meetings: string;
  ratio: string;
};

export type TeamAnalyticsData = {
  summary: ChartSummary;
  time_and_cost: TimeAndCostData[];
  meetings_time_ratio: TimeRatioData[];
  meetings_by_participants: ParticipantData[];
  member_activity: TeamMemberStats[];
};

export type TeamAnalyticsParams = TeamChartParams & {
  team_id?: number;
  insight_type?: 'mostActive' | 'leastActive';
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
    params: Omit<TeamAnalyticsParams, 'type'>,
  ): Promise<TeamMemberStats[]> => {
    return Promise.resolve(mockAnalyticsData.member_activity);

    // const insightType = params.insight_type || 'mostActive';
    // return apiClient
    //   .get(`/analytic/team/member-activity/${insightType}`, { params })
    //   .then(({ data }) => data.data);
  },
};
