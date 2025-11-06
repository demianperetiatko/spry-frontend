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

  getTeamChartData: async (
    params: TeamAnalyticsPeriodParams,
  ): Promise<PlotData[]> => {
    const { data } = await apiClient.get('/team/chart/', { params });
    return data.data;
  },

  getTeamKPI: async (params: TeamAnalyticsParams): Promise<TeamKPI[]> => {
    const { data } = await apiClient.get('/analytic/organization/meeting/kpi', {
      params,
    });
    return data.data;
  },

  getTeamTimeAndCost: async (
    params: TeamAnalyticsParams,
  ): Promise<TeamTimeAndCost[]> => {
    const { data } = await apiClient.get('/analytic/organization/meeting', {
      params,
    });
    return data.data;
  },

  getTeamParticipantsDistribution: async (
    params: TeamAnalyticsParams,
  ): Promise<TeamParticipantDistribution[]> => {
    const { data } = await apiClient.get(
      '/analytic/organization/meeting/participants',
      { params },
    );
    return data.data;
  },

  getTeamMeetingsByParticipants: async (
    params: TeamAnalyticsParams,
  ): Promise<TeamMeetingsByParticipants[]> => {
    const { data } = await apiClient.get(
      '/analytic/organization/meeting/distribution',
      { params },
    );
    return data.data;
  },

  getTeamMemberActivity: async (
    params: TeamAnalyticsInsightsParams,
  ): Promise<
    | TeamInsightAttendees[]
    | TeamInsightOrganizers[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[]
  > => {
    const { data } = await apiClient.get(
      `/analytic/organization/meeting/table`,
      {
        params: {
          ...params,
          sort_by: params.sort_by || 'member_name',
          sort_order: params.sort_order || 'desc',
          type: params.type || 'attendees',
        },
      },
    );
    return data.data;
  },

  getTeamProductivity: async (
    params: TeamAnalyticsParams & TeamProductivityParams,
  ): Promise<OrganizationProductivity> => {
    const { data } = await apiClient.get(
      `/analytic/organization/productivity`,
      {
        params,
      },
    );
    return mapProductivityResponse(data, params.sort_by, params.sort_order);
  },
};
