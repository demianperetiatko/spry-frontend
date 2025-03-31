import apiClient from 'globals/apiClient';
import { mockPersonalCollaboration } from './mockPersonalData';
import {
  PersonalKPI,
  PersonalAnalyticsParams,
  PersonalInsightCollaboration,
  PersonalInsightType,
  PersonalParticipantDistributionData,
  PersonalSortType,
  PersonalTimeAndCostData,
  PersonalTimeRatioData,
} from './personalChartServiceTypes';

export const personalChartService = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),

  getPersonalKPI: (params: PersonalAnalyticsParams): Promise<PersonalKPI[]> => {
    return apiClient
      .get('/analytic/personal/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getPersonalTimeAndCost: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalTimeAndCostData[]> => {
    return apiClient
      .get('/analytic/personal/meeting', { params })
      .then(({ data }) => data.data);
  },

  getPersonalTimeRatio: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalTimeRatioData[]> => {
    return apiClient
      .get('/analytic/personal/meeting/time', { params })
      .then(({ data }) => data.data);
  },

  getPersonalParticipantsDistribution: (
    params: PersonalAnalyticsParams,
  ): Promise<PersonalParticipantDistributionData[]> => {
    return apiClient
      .get('/analytic/personal/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getPersonalActivity: (
    params: PersonalAnalyticsParams & {
      insight_type?: PersonalInsightType;
      sort_type?: PersonalSortType;
    },
  ): Promise<PersonalInsightCollaboration[]> => {
    const { insight_type = 'collaboration' } = params;

    // switch (insight_type) {
    //   case 'collaboration':
    //     return Promise.resolve(mockTeamCollaboration);

    return personalChartService.delay(4500).then(() => {
      switch (insight_type) {
        case 'collaboration':
          return mockPersonalCollaboration;
      }
    });

    // const { insight_type = 'collaboration', sort_type = 'mostActive', ...restParams } = params;
    // return apiClient
    //   .get(`/analytic/personal/member-activity/${insight_type}/${sort_type}`, { params: restParams })
    //   .then(({ data }) => data.data);
  },
};
