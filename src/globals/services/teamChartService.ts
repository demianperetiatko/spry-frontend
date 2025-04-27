import apiClient from 'globals/apiClient';

import {
  TeamAnalyticsPeriodParams,
  PlotData,
  TeamAnalyticsParams,
  TeamKPI,
  TeamTimeAndCost,
  TeamInsightCollaboration,
  TeamTimeRatio,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightRecurringMeetings,
  TeamAnalyticsInsightsParams,
  TeamParticipantDistribution,
  TeamMeetingsByParticipants,
} from './teamChartServiceTypes';

export const teamChartService = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),
  getTeamChartData: (
    params: TeamAnalyticsPeriodParams,
  ): Promise<PlotData[]> => {
    return apiClient
      .get('/team/chart/', { params })
      .then(({ data }) => data.data);
  },

  getTeamKPI: (params: TeamAnalyticsParams): Promise<TeamKPI[]> => {
    return apiClient
      .get('/analytic/team/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeAndCost: (
    params: TeamAnalyticsParams,
  ): Promise<TeamTimeAndCost[]> => {
    return apiClient
      .get('/analytic/team/meeting', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeRatio: (params: TeamAnalyticsParams): Promise<TeamTimeRatio[]> => {
    return apiClient
      .get('/analytic/team/meeting/time', { params })
      .then(({ data }) => data.data);
  },

  getTeamParticipantsDistribution: (
    params: TeamAnalyticsParams,
  ): Promise<TeamParticipantDistribution[]> => {
    return apiClient
      .get('/analytic/team/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getTeamMeetingsByParticipants: (
    params: TeamAnalyticsParams,
  ): Promise<TeamMeetingsByParticipants[]> => {
    return apiClient
      .get('/analytic/team/meeting/distribution', { params })
      .then(({ data }) => data.data);
  },

  getTeamMemberActivity: (
    params: TeamAnalyticsInsightsParams,
  ): Promise<
    | TeamInsightAttendees[]
    | TeamInsightOrganizers[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[]
  > => {
    return apiClient
      .get(`/analytic/team/meeting/table`, {
        params: {
          ...params,
          sort_by: params.sort_by || 'member_name',
          sort_order: params.sort_order || 'desc',
          type: params.type || 'attendees',
        },
      })
      .then(({ data }) => data.data);
  },
};
