import apiClient, { getGlobalOrganizationId } from 'globals/apiClient';

import {
  TeamAnalyticsPeriodParams,
  PlotData,
  TeamAnalyticsParams,
  TeamKPI,
  TeamTimeAndCost,
  TeamInsightCollaboration,
  TeamInsightAttendee,
  TeamInsightOrganizer,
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

  getTeamKPI: async (
    params: TeamAnalyticsParams,
    organizationId?: string,
  ): Promise<TeamKPI[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/analytics/organization/meeting/kpi`,
      {
        params,
      },
    );
    return data.data;
  },

  getTeamTimeAndCost: async (
    params: TeamAnalyticsParams,
    organizationId?: string,
  ): Promise<TeamTimeAndCost[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/analytics/organization/meeting`,
      {
        params,
      },
    );
    return data.data;
  },

  getTeamParticipantsDistribution: async (
    params: TeamAnalyticsParams,
    organizationId?: string,
  ): Promise<TeamParticipantDistribution[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/analytics/organization/meeting/participants`,
      { params },
    );
    return data.data;
  },

  getTeamMeetingsByParticipants: async (
    params: TeamAnalyticsParams,
    organizationId?: string,
  ): Promise<TeamMeetingsByParticipants[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/analytics/organization/meeting/distribution`,
      { params },
    );
    return data.data;
  },

  getTeamMemberActivity: async (
    params: TeamAnalyticsInsightsParams,
    organizationId?: string,
  ): Promise<
    | TeamInsightAttendee[]
    | TeamInsightOrganizer[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[]
  > => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/analytics/organization/meeting/table`,
      {
        params: {
          ...params,
          sort_by: params.sort_by || 'member_name',
          sort_order: params.sort_order || 'desc',
          table_type: params.table_type || 'attendees',
        },
      },
    );
    return data.data;
  },

  getTeamProductivity: async (
    params: TeamAnalyticsParams & TeamProductivityParams,
    organizationId?: string,
  ): Promise<OrganizationProductivity> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/analytics/organization/productivity`,
      {
        params,
      },
    );
    return mapProductivityResponse(data, params.sort_by, params.sort_order);
  },
};
