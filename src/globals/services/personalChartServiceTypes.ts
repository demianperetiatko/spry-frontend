import { KeyPath } from 'components/DataTable/DataTable';
import { DeepWorkKPIs } from './teamChartServiceTypes';
import { Meeting } from 'globals/types/Meeting';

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

export interface PersonalParticipantDistribution {
  data: Meeting<'one_to_one' | 'three_to_five' | 'more_than_five'>[];
}

export interface PersonalMeetingsByParticipants {
  data: Meeting<'inside_team' | 'cross_team' | 'external'>[];
}

type Member = {
  name: string;
  email: string;
  photo_url: string | null;
};

export type PersonalInsightCollaboration = {
  id: number;
  member_profile: Member;
  email: string | undefined;
  collab_time: number;
};

type MeetingProfile = {
  name: string;
  recurring_type: string;
  duration: number;
  cancelled: boolean;
};

export type PersonalInsightRecurringMeetings = {
  id: number;
  meeting_profile: MeetingProfile;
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
  value: {
    percent: number;
    hours: number;
  };
  change: string;
  positive: boolean;
  type_value: 'productivity';
};

export type PersonalProductivity = {
  productivity: PersonalProductivityItem[];
};
