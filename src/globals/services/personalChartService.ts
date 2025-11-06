import apiClient from 'globals/apiClient';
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
  ): Promise<PersonalKPI[]> => {
    const { data } = await apiClient.get('/analytic/personal/meeting/kpi', {
      params,
    });
    return data.data;
  },

  getPersonalTimeAndCost: async (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalTimeAndCost[]> => {
    const { data } = await apiClient.get('/analytic/personal/meeting', {
      params,
    });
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
  ): Promise<PersonalParticipantDistribution[]> => {
    const { data } = await apiClient.get(
      '/analytic/personal/meeting/participants',
      { params },
    );
    return data.data;
  },

  getPersonalMeetingsByParticipants: async (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalMeetingsByParticipants[]> => {
    const { data } = await apiClient.get(
      '/analytic/personal/meeting/distribution',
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
  ): Promise<PersonalInsightCollaboration[]> => {
    const { data } = await apiClient.get(`/analytic/personal/meeting/table`, {
      params: {
        ...params,
        sort_by: params.sort_by || 'email',
        sort_order: params.sort_order || 'desc',
        type: params.type || 'collaboration',
      },
    });
    return data.data;
  },

  getPersonalProductivity: async (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalProductivity> => {
    const { data } = await apiClient.get('/analytic/personal/productivity', {
      params,
    });
    return data;
  },
};
