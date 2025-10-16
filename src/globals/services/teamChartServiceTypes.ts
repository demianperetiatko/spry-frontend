import { KeyPath } from 'components/DataTable/DataTable';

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
  type?: TeamInsightType;
  sort_by?:
    | KeyPath<TeamInsightAttendees>
    | KeyPath<TeamInsightOrganizers>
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

export type TeamParticipantDistribution = {
  data: Array<{
    key: 'one_to_one' | 'three_to_five' | 'more_than_five';
    title: string;
    value: number;
  }>;
};

export type TeamMeetingsByParticipants = {
  data: Array<{
    key: 'inside_team' | 'cross_team' | 'external';
    title: string;
    value: number;
  }>;
};

type TeamMember = {
  name: string;
  email: string;
  photo_url: string | null;
};

export type TeamInsightAttendees = {
  id: number;
  member_profile: TeamMember;
  time: number;
  cost?: number;
  ratio: number;
};

export type TeamInsightOrganizers = {
  id: number;
  member_profile: TeamMember;
  count?: number;
};

export type TeamInsightCollaboration = {
  id: number;
  team_name: string;
  team_manager_profile: TeamMember;
  collab_time: number;
  collab_cost?: number;
};

type RecurringMeeting = {
  name: string;
  duration: number;
  recurring_type: string;
};

export type TeamInsightRecurringMeetings = {
  id: number;
  meeting_profile: RecurringMeeting;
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
    attendees: TeamInsightAttendees[];
    organizers: TeamInsightOrganizers[];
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
  meetings_time: number;
  deep_work: number;
  transition_time: number;
  buffers: number;
  meeting_hours: number;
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
  value?: number;
  change?: string;
  positive: boolean;
};

export type OrganizationProductivity = {
  productivity: OrganizationProductivityItem[];
  data?: (OrganizationMemberProductivity | OrganizationTeamProductivity)[];
};
