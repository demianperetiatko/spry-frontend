import { KeyPath } from 'components/DataTable/DataTable';
import { DeepWorkKPIs } from './teamChartServiceTypes';

export type PersonalAnalyticsPeriodParams = {
  start_date: string;
  end_date: string;
};

export type PersonalAnalyticsParams = PersonalAnalyticsPeriodParams & {
  member_id?: number;
};

export type PersonalAnalyticsInsightsParams = PersonalAnalyticsParams & {
  type?: PersonalInsightType;
  sort_by?:
    | KeyPath<PersonalInsightCollaboration>
    | KeyPath<PersonalInsightRecurringMeetings>;
  sort_order?: 'asc' | 'desc';
};

type TypeValue = 'time' | 'percent' | 'count' | 'currency';

export type PersonalKPI = {
  key: string;
  name: string;
  title: string;
  value?: number;
  change?: string;
  positive: boolean;
  type_value: TypeValue;
};

export type PersonalTimeAndCost = {
  date: string;
  recurring: number;
  'one-time': number;
  external: number;
  ratio: number;
};

export type PersonalTimeRatio = {
  date: string;
  ratio: number;
};

export type PersonalParticipantDistribution = {
  data: Array<{
    key: 'one_to_one' | 'three_to_five' | 'more_than_five';
    title: string;
    value: number;
  }>;
};

export type PersonalMeetingsByParticipants = {
  data: Array<{
    key: 'inside_team' | 'cross_team' | 'external';
    title: string;
    value: number;
  }>;
};

type Member = {
  name: string;
  email: string;
  photo_url: string | null;
};

export type PersonalInsightCollaboration = {
  id: number;
  member_profile: Member;
  collab_time: number;
};

type Meeting = {
  name: string;
  recurring_type: string;
  duration: number;
  cancelled: boolean;
};

export type PersonalInsightRecurringMeetings = {
  id: number;
  meeting_profile: Meeting;
  cancellation_rate: number;
  total_time: number;
  total_cost?: number;
};

export type PersonalAnalyticsData = {
  KPI: PersonalKPI;
  timeAndCost: PersonalTimeAndCost[];
  meetingsTimeRatio: PersonalTimeRatio[];
  meetingsByParticipants: PersonalParticipantDistribution[];
  memberActivity: {
    collaboration: PersonalInsightCollaboration[];
  };
};

export type PersonalInsightType = 'collaboration' | 'recurring_meetings';

export type PersonalProductivityItem = {
  key: keyof DeepWorkKPIs;
  title: string;
  value: number;
  change: string;
  positive: boolean;
};

export type PersonalProductivity = {
  productivity: PersonalProductivityItem[];
};
