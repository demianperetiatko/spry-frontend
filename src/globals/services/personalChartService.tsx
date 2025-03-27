import apiClient from 'globals/apiClient';
import { mockPersonalCollaboration } from './mockPersonalData';

export type PersonalAnalyticsPeriodParams = {
  start_date: string;
  end_date: string;
};

export type PersonalKPI = {
  total_time: {
    label: string;
    value: string;
    change: string;
    negative: boolean;
  };
  avg_time_daily: {
    label: string;
    value: string;
    change: string;
    negative: boolean;
  };
  meetings_count: {
    label: string;
    value: string;
    change: string;
    negative: boolean;
  };
  meetings_ratio: {
    label: string;
    value: string;
    change: string;
    negative: boolean;
  };
  meetings_cancelled: {
    label: string;
    value: string;
    change: string;
    negative: boolean;
  };
};

export type PersonalTimeAndCostData = {
  date: string;
  recurring: number;
  'one-time': number;
  external: number;
  avgTimePerMember: number;
  avgCostPerMember: number;
};

export type PersonalTimeRatioData = {
  date: string;
  ratio: number;
};

export type PersonalParticipantDistributionData = {
  date: string;
  '1:1': number;
  '3-5': number;
  '6+': number;
};

type Member = {
  id: number;
  name: string;
  email: string;
  photo_url: string | null;
};

export type PersonalInsightCollaboration = {
  member: Member;
  collaboration_time: number;
};

export type PersonalAnalyticsData = {
  KPI: PersonalKPI;
  timeAndCost: PersonalTimeAndCostData[];
  meetingsTimeRatio: PersonalTimeRatioData[];
  meetingsByParticipants: PersonalParticipantDistributionData[];
  memberActivity: {
    collaboration: PersonalInsightCollaboration[];
  };
};

export type PersonalPeriodType = 'daily' | 'weekly' | 'monthly';

export type PersonalInsightType = 'collaboration';

export type PersonalSortType = 'mostActive' | 'leastActive';

export type PersonalAnalyticsInsightsParams = PersonalAnalyticsPeriodParams & {
  member_id?: number;
  insight_type?: PersonalInsightType;
  sort_type?: PersonalSortType;
};

export type KPIData = {
  name: string;
  title: string;
  value: string;
  change: string;
};

export const personalChartService = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),

  getPersonalKPI: (
    params: PersonalAnalyticsInsightsParams,
  ): Promise<KPIData[]> => {
    return apiClient
      .get('/analytic/personal/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getPersonalTimeAndCost: (
    params: PersonalAnalyticsInsightsParams,
  ): Promise<PersonalTimeAndCostData[]> => {
    return apiClient
      .get('/analytic/personal/meeting', { params })
      .then(({ data }) => data.data);
  },

  getPersonalTimeRatio: (
    params: PersonalAnalyticsInsightsParams,
  ): Promise<PersonalTimeRatioData[]> => {
    return apiClient
      .get('/analytic/personal/meeting/time', { params })
      .then(({ data }) => data.data);
  },

  getPersonalParticipantsDistribution: (
    params: PersonalAnalyticsInsightsParams,
  ): Promise<PersonalParticipantDistributionData[]> => {
    return apiClient
      .get('/analytic/personal/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getPersonalActivity: (
    params: PersonalAnalyticsInsightsParams & {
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
