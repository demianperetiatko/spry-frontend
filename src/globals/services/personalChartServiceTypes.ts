export type PersonalAnalyticsPeriodParams = {
  start_date: string;
  end_date: string;
};

export type PersonalAnalyticsParams = PersonalAnalyticsPeriodParams & {
  member_id?: number;
};

export type PersonalAnalyticsInsightsParams = PersonalAnalyticsParams & {
  insight_type?: PersonalInsightType;
  sort_type?: PersonalSortType;
};

export type PersonalKPI = {
  name: string;
  title: string;
  value: string;
  change: string;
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
