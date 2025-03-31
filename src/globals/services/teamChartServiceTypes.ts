export type TeamAnalyticsPeriodParams = {
  start_date: string;
  end_date: string;
};

export type PlotData = {
  date: string;
  recurring: number;
  'one-time': number;
  [key: string]: string | number;
};

export type TeamKPI = {
  name: string;
  title: string;
  value: string;
  change: string;
};

export type TeamTimeAndCost = {
  date: string;
  recurring: number;
  'one-time': number;
  external: number;
  avgTimePerMember: number;
  avgCostPerMember: number;
};

export type TeamTimeRatio = {
  date: string;
  ratio: number;
};

export type TeamParticipantDistribution = {
  date: string;
  [key: string]: string | number;
};

type TeamMember = {
  id: number;
  name: string;
  email: string;
  photo_url: string | null;
};

export type TeamInsightAttendees = {
  member: TeamMember;
  time_on_meetings: number;
  meetings_cost?: number;
  meetings_time_ratio: number;
};

export type TeamInsightOrganizers = {
  manager: TeamMember;
  organized_meetings?: number;
};

export type TeamInsightCollaboration = {
  team_name: string;
  manager: TeamMember;
  collaboration_time: number;
  collaboration_cost?: number;
};

type RecurringMeeting = {
  name: string;
  duration: number;
  recurring: string;
};

export type TeamInsightRecurringMeetings = {
  meeting: RecurringMeeting;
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
    collaboration: TeamInsightCollaboration[];
    recurringMeetings: TeamInsightRecurringMeetings[];
  };
};

export type PeriodType = 'daily' | 'weekly' | 'monthly';

export type TeamInsightType =
  | 'attendees'
  | 'organizers'
  | 'collaboration'
  | 'recurringMeetings';

export type TeamSortType =
  | 'mostActive'
  | 'leastActive'
  | 'mostTimeSpent'
  | 'leastTimeSpent'
  | 'mostCancelled';

export type TeamAnalyticsParams = TeamAnalyticsPeriodParams & {
  team_id?: number;
  insight_type?: TeamInsightType;
  sort_type?: TeamSortType;
};

export type KPIData = {
  name: string;
  title: string;
  value: string;
  change: string;
};
