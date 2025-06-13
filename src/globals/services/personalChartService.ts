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
import { mapPersonalProductivityResponse } from './productivityMapper';

export const personalChartService = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),

  getPersonalKPI: (params: PersonalAnalyticsParams): Promise<PersonalKPI[]> => {
    return apiClient
      .get('/analytic/personal/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getPersonalTimeAndCost: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalTimeAndCost[]> => {
    return apiClient
      .get('/analytic/personal/meeting', { params })
      .then(({ data }) => data.data);
  },

  getPersonalTimeRatio: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalTimeRatio[]> => {
    return apiClient
      .get('/analytic/personal/meeting/time', { params })
      .then(({ data }) => data.data);
  },

  getPersonalParticipantsDistribution: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalParticipantDistribution[]> => {
    return apiClient
      .get('/analytic/personal/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getPersonalMeetingsByParticipants: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalMeetingsByParticipants[]> => {
    return apiClient
      .get('/analytic/personal/meeting/distribution', { params })
      .then(({ data }) => data.data);
  },

  getPersonalActivity: (
    params: PersonalAnalyticsParams & {
      insight_type?: PersonalInsightType;
      sort_by?:
        | KeyPath<PersonalInsightCollaboration>
        | KeyPath<PersonalInsightRecurringMeetings>;
      sort_order?: string;
      type?: string;
    },
  ): Promise<PersonalInsightCollaboration[]> => {
    return apiClient
      .get(`/analytic/personal/meeting/table`, {
        params: {
          ...params,
          sort_by: params.sort_by || 'email',
          sort_order: params.sort_order || 'desc',
          type: params.type || 'collaboration',
        },
      })
      .then(({ data }) => data.data);
  },

  getPersonalProductivity: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalProductivity> => {
    return apiClient
      .get('/analytic/personal/productivity', { params })
      .then(({ data }) => {
        return mapPersonalProductivityResponse(data);
      });
  },
};
