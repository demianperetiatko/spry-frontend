import { KeyPath } from 'components/DataTable/DataTable';
import { Meeting } from 'globals/types/Meeting';

export type TeamAnalyticsPeriodParams = {
  start_date: string;
  end_date: string;
};

export type TeamAnalyticsParams = TeamAnalyticsPeriodParams & {
  team_id?: number | null;
};

export type TeamAnalyticsTimeAndCostParams = TeamAnalyticsParams & {
  type?: 'time' | 'cost';
};

export type TeamAnalyticsInsightsParams = TeamAnalyticsParams & {
  table_type?: TeamInsightType;
  sort_by?:
    | KeyPath<TeamInsightAttendee>
    | KeyPath<TeamInsightOrganizer>
    | KeyPath<TeamInsightCollaboration>
    | KeyPath<TeamInsightRecurringMeetings>;
  sort_order?: 'asc' | 'desc';
};

export type PlotData = {
  date: string;
  recurring: number;
  'one-time': number;
  [key: string]: string | number;
};

type TypeValue = 'time' | 'percent' | 'count' | 'currency';

export type TeamKPI = {
  key: string;
  name: string;
  title: string;
  value?: number;
  change?: string;
  positive: boolean;
  type_value: TypeValue;
};

export type TeamTimeAndCost = {
  date: string;
  recurring: number;
  'one-time': number;
  external: number;
  ratio: number;
};

export type TeamTimeRatio = {
  date: string;
  ratio: number;
};

export interface TeamParticipantDistribution {
  data: Meeting<'one_to_one' | 'three_to_five' | 'more_than_five'>[];
}

export interface TeamMeetingsByParticipants {
  data: Meeting<'inside_team' | 'cross_team' | 'external'>[];
}

type TeamMember = {
  id: string;
  name: string;
  email: string;
  photo_url: string | null;
};

export interface TeamInsightMember {
  id: number;
  member_profile: TeamMember;
}

export interface TeamInsightAttendee extends TeamInsightMember {
  time: number;
  cost?: number;
  ratio: number;
}

export interface TeamInsightOrganizer extends TeamInsightMember {
  avg_attendees?: number;
  count?: number;
  meetings_time?: number;
  meetings_wo_agenda_percent?: number;
  recurring_meetings_percent?: number;
}

export type TeamInsightCollaboration = {
  id: number;
  team_name: string;
  team_manager_profile: TeamMember;
  collab_time: number;
  collab_cost?: number;
};

type MeetingProfile = {
  name: string;
  duration: number;
  recurring_type: string;
};

export type TeamInsightRecurringMeetings = {
  id: number;
  meeting_profile: MeetingProfile;
  attendees: number;
  cancellation_rate: number;
  total_time: number;
  total_cost?: number;
};

export type TeamAnalyticsData = {
  KPI: TeamKPI;
  timeAndCost: TeamTimeAndCost[];
  meetingsTimeRatio: TeamTimeRatio[];
  meetingsByParticipants: TeamParticipantDistribution[];
  memberActivity: {
    attendees: TeamInsightAttendee[];
    organizers: TeamInsightOrganizer[];
    teams_collab: TeamInsightCollaboration[];
    recurring_meetings: TeamInsightRecurringMeetings[];
  };
};

export type PeriodType = 'daily' | 'weekly' | 'monthly';

export type TeamAttendeesInsightSortBy =
  | 'member_name'
  | 'time'
  | 'cost'
  | 'ratio';

export type TeamOrganizersInsightSortBy = 'member_name' | 'count';

export type TeamTeamsCollabInsightSortBy =
  | 'team_name'
  | 'collab_time'
  | 'collab_cost';

export type TeamRecurringMeetingsInsightSortBy =
  | 'meeting_name'
  | 'cancellation_rate'
  | 'total_time'
  | 'total_cost';

export type TeamInsightType =
  | 'attendees'
  | 'organizers'
  | 'teams_collab'
  | 'recurring_meetings';

export type TeamProductivityParams = {
  list_type?: 'members' | 'teams';
  sort_by?: 'meetings_time' | 'deep_work';
  sort_order?: 'asc' | 'desc';
};

export type DeepWorkKPIs = {
  meetings_time: {
    percent: number;
    hours: number;
  };
  deep_work: {
    percent: number;
    hours: number;
  };
  transition_time: {
    percent: number;
    hours: number;
  };
  buffers: {
    percent: number;
    hours: number;
  };
};

export type OrganizationMemberProductivity = {
  id: string;
  member_profile: TeamMember;
} & DeepWorkKPIs;

export type OrganizationTeamProductivity = {
  id: string;
  name: string;
} & DeepWorkKPIs;

export type OrganizationProductivityItem = {
  key: keyof DeepWorkKPIs;
  title: string;
  value?: {
    percent: number;
    hours: number;
  };
  change?: string;
  positive: boolean;
  type_value: 'productivity';
};

export type OrganizationProductivity = {
  productivity: OrganizationProductivityItem[];
  data?: (OrganizationMemberProductivity | OrganizationTeamProductivity)[];
};
