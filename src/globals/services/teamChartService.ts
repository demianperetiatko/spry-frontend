import apiClient from 'globals/apiClient';

import {
  TeamAnalyticsPeriodParams,
  PlotData,
  TeamAnalyticsParams,
  TeamKPI,
  TeamTimeAndCost,
  TeamInsightCollaboration,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightRecurringMeetings,
  TeamAnalyticsInsightsParams,
  TeamParticipantDistribution,
  TeamMeetingsByParticipants,
  OrganizationProductivity,
  TeamProductivityParams,
} from './teamChartServiceTypes';
import { mapProductivityResponse } from './productivityMapper';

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
      .get('/analytic/organization/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeAndCost: (
    params: TeamAnalyticsParams,
  ): Promise<TeamTimeAndCost[]> => {
    return apiClient
      .get('/analytic/organization/meeting', { params })
      .then(({ data }) => data.data);
  },

  getTeamParticipantsDistribution: (
    params: TeamAnalyticsParams,
  ): Promise<TeamParticipantDistribution[]> => {
    return apiClient
      .get('/analytic/organization/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getTeamMeetingsByParticipants: (
    params: TeamAnalyticsParams,
  ): Promise<TeamMeetingsByParticipants[]> => {
    return apiClient
      .get('/analytic/organization/meeting/distribution', { params })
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
      .get(`/analytic/organization/meeting/table`, {
        params: {
          ...params,
          sort_by: params.sort_by || 'member_name',
          sort_order: params.sort_order || 'desc',
          type: params.type || 'attendees',
        },
      })
      .then(({ data }) => data.data);
  },

  getTeamProductivity: (
    params: TeamAnalyticsParams & TeamProductivityParams,
  ): Promise<OrganizationProductivity> => {
    return apiClient
      .get(`/analytic/organization/productivity`, {
        params,
      })
      .then(({ data }) =>
        mapProductivityResponse(data, params.sort_by, params.sort_order),
      );
  },
};
