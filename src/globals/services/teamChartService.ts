import apiClient from 'globals/apiClient';
import {
  mockTopAttendees,
  mockTopOrganizers,
  mockTeamCollaboration,
  mockRecurringMeetings,
} from './mockTeamsData';

import {
  TeamAnalyticsPeriodParams,
  PlotData,
  TeamAnalyticsParams,
  TeamKPI,
  TeamTimeAndCost,
  TeamInsightCollaboration,
  TeamTimeRatio,
  TeamSortType,
  TeamParticipants,
  TeamInsightType,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightRecurringMeetings,
} from './teamChartServiceTypes';

export const teamChartService = {
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),
  getTeamChartData: (
    params: TeamAnalyticsPeriodParams,
  ): Promise<PlotData[]> => {
    return apiClient
      .get('/team/chart/', { params })
      .then(({ data }) => data.data);
  },

  getTeamKPI: (params: TeamAnalyticsParams): Promise<TeamKPI[]> => {
    return apiClient
      .get('/analytic/team/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeAndCost: (
    params: TeamAnalyticsParams,
  ): Promise<TeamTimeAndCost[]> => {
    return apiClient
      .get('/analytic/team/meeting', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeRatio: (params: TeamAnalyticsParams): Promise<TeamTimeRatio[]> => {
    return apiClient
      .get('/analytic/team/meeting/time', { params })
      .then(({ data }) => data.data);
  },

  getTeamParticipantsDistribution: (
    params: TeamAnalyticsParams,
  ): Promise<TeamParticipants[]> => {
    return apiClient
      .get('/analytic/team/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getTeamMemberActivity: (
    params: TeamAnalyticsParams & {
      insight_type?: TeamInsightType;
      sort_type?: TeamSortType;
    },
  ): Promise<
    | TeamInsightAttendees[]
    | TeamInsightOrganizers[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[]
  > => {
    const { insight_type = 'attendees' } = params;

    // switch (insight_type) {
    //   case 'attendees':
    //     return Promise.resolve(mockTopAttendees);
    //   case 'organizers':
    //     return Promise.resolve(mockTopOrganizers);
    //   case 'collaboration':
    //     return Promise.resolve(mockTeamCollaboration);
    //   case 'recurringMeetings':
    //     return Promise.resolve(mockRecurringMeetings);
    // }

    return teamChartService.delay(4500).then(() => {
      switch (insight_type) {
        case 'attendees':
          return mockTopAttendees;
        case 'organizers':
          return mockTopOrganizers;
        case 'collaboration':
          return mockTeamCollaboration;
        case 'recurringMeetings':
          return mockRecurringMeetings;
      }
    });

    // const { insight_type = 'attendees', sort_type = 'mostActive', ...restParams } = params;
    // return apiClient
    //   .get(`/analytic/team/member-activity/${insight_type}/${sort_type}`, { params: restParams })
    //   .then(({ data }) => data.data);
  },
};
