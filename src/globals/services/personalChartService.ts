import apiClient, { getGlobalOrganizationId } from 'globals/apiClient';
import {
  PersonalKPI,
  PersonalAnalyticsParams,
  PersonalInsightCollaboration,
  PersonalInsightType,
  PersonalParticipantDistribution,
  PersonalTimeAndCost,
  PersonalTimeRatio,
  PersonalInsightRecurringMeetings,
  PersonalProductivity,
  PersonalMeetingsByParticipants,
} from './personalChartServiceTypes';
import { KeyPath } from 'components/DataTable/DataTable';

export const personalChartService = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),

  getPersonalKPI: async (
    params: PersonalAnalyticsParams,
    organizationId?: string,
  ): Promise<PersonalKPI[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/members/${params.member_id}/analytics/personal/meeting/kpi`,
      {
        params,
      },
    );
    return data.data;
  },

  getPersonalTimeAndCost: async (
    params: PersonalAnalyticsParams,
    organizationId?: string,
  ): Promise<PersonalTimeAndCost[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/members/${params.member_id}/analytics/personal/meeting`,
      {
        params,
      },
    );
    return data.data;
  },

  getPersonalTimeRatio: async (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalTimeRatio[]> => {
    const { data } = await apiClient.get('/analytic/personal/meeting/time', {
      params,
    });
    return data.data;
  },

  getPersonalParticipantsDistribution: async (
    params: PersonalAnalyticsParams,
    organizationId?: string,
  ): Promise<PersonalParticipantDistribution[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/members/${params.member_id}/analytics/personal/meeting/participants`,
      { params },
    );
    return data.data;
  },

  getPersonalMeetingsByParticipants: async (
    params: PersonalAnalyticsParams,
    organizationId?: string,
  ): Promise<PersonalMeetingsByParticipants[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/members/${params.member_id}/analytics/personal/meeting/distribution`,
      { params },
    );
    return data.data;
  },

  getPersonalActivity: async (
    params: PersonalAnalyticsParams & {
      insight_type?: PersonalInsightType;
      sort_by?:
        | KeyPath<PersonalInsightCollaboration>
        | KeyPath<PersonalInsightRecurringMeetings>;
      sort_order?: string;
      type?: string;
    },
    organizationId?: string,
  ): Promise<PersonalInsightCollaboration[]> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/members/${params.member_id}/analytics/personal/meeting/table`,
      {
        params: {
          ...params,
          sort_by: params.sort_by || 'email',
          sort_order: params.sort_order || 'desc',
          table_type: params.type || 'collaboration',
        },
      },
    );
    return data.data;
  },

  getPersonalProductivity: async (
    params: PersonalAnalyticsParams,
    organizationId?: string,
  ): Promise<PersonalProductivity> => {
    const orgId = organizationId || getGlobalOrganizationId();
    const { data } = await apiClient.get(
      `/organizations/${orgId}/members/${params.member_id}/analytics/personal/productivity`,
      {
        params,
      },
    );
    return data;
  },
};
