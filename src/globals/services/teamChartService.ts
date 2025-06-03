import apiClient from 'globals/apiClient';

import {
  TeamAnalyticsPeriodParams,
  PlotData,
  TeamAnalyticsParams,
  TeamKPI,
  TeamTimeAndCost,
  TeamInsightCollaboration,
  TeamInsightAttendees,
  TeamInsightOrganizers,
  TeamInsightRecurringMeetings,
  TeamAnalyticsInsightsParams,
  TeamParticipantDistribution,
  TeamMeetingsByParticipants,
  TeamProductivity,
  TeamProductivityParams,
} from './teamChartServiceTypes';
import {
  mockProductivityData,
  mockOrganizationProductivityData,
} from './mockProductivityData';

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
      .get('/analytic/organization/meeting/kpi', { params })
      .then(({ data }) => data.data);
  },

  getTeamTimeAndCost: (
    params: TeamAnalyticsParams,
  ): Promise<TeamTimeAndCost[]> => {
    return apiClient
      .get('/analytic/organization/meeting', { params })
      .then(({ data }) => data.data);
  },

  getTeamParticipantsDistribution: (
    params: TeamAnalyticsParams,
  ): Promise<TeamParticipantDistribution[]> => {
    return apiClient
      .get('/analytic/organization/meeting/participants', { params })
      .then(({ data }) => data.data);
  },

  getTeamMeetingsByParticipants: (
    params: TeamAnalyticsParams,
  ): Promise<TeamMeetingsByParticipants[]> => {
    return apiClient
      .get('/analytic/organization/meeting/distribution', { params })
      .then(({ data }) => data.data);
  },

  getTeamMemberActivity: (
    params: TeamAnalyticsInsightsParams,
  ): Promise<
    | TeamInsightAttendees[]
    | TeamInsightOrganizers[]
    | TeamInsightCollaboration[]
    | TeamInsightRecurringMeetings[]
  > => {
    return apiClient
      .get(`/analytic/organization/meeting/table`, {
        params: {
          ...params,
          sort_by: params.sort_by || 'member_name',
          sort_order: params.sort_order || 'desc',
          type: params.type || 'attendees',
        },
      })
      .then(({ data }) => data.data);
  },

  getTeamProductivity: (
    params: TeamAnalyticsParams & TeamProductivityParams,
  ): Promise<TeamProductivity> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let data: TeamProductivity;

        if (params.team_id === null) {
          data = mockOrganizationProductivityData;

          if (params.list_type === 'teams') {
            console.log('Transforming teams data to member-like format');
            const transformedData: TeamProductivity = {
              change_percentage: data.change_percentage,
              productivity: data.productivity,
              distribution:
                data.teams?.map((team) => ({
                  id: team.id,
                  name: team.name,
                  meetings_time: team.meetings_time,
                  deep_work: team.deep_work,
                  transition_time: team.transition_time,
                  buffers: team.buffers,
                })) || [],
            };
            console.log('Transformed data:', transformedData);

            if (
              transformedData.distribution &&
              params.sort_by &&
              params.sort_order
            ) {
              transformedData.distribution.sort((a, b) => {
                const aValue = a[params.sort_by as keyof typeof a] as number;
                const bValue = b[params.sort_by as keyof typeof b] as number;

                if (params.sort_order === 'asc') {
                  return aValue - bValue;
                } else {
                  return bValue - aValue;
                }
              });
            }

            resolve(transformedData);
          } else {
            const transformedData: TeamProductivity = {
              change_percentage: data.change_percentage,
              productivity: data.productivity,
              distribution:
                data.members?.map((member) => ({
                  id: member.id,
                  name: member.member_profile.name,
                  meetings_time: member.meetings_time,
                  deep_work: member.deep_work,
                  transition_time: member.transition_time,
                  buffers: member.buffers,
                })) || [],
            };

            if (
              transformedData.distribution &&
              params.sort_by &&
              params.sort_order
            ) {
              transformedData.distribution.sort((a, b) => {
                const aValue = a[params.sort_by as keyof typeof a] as number;
                const bValue = b[params.sort_by as keyof typeof b] as number;

                if (params.sort_order === 'asc') {
                  return aValue - bValue;
                } else {
                  return bValue - aValue;
                }
              });
            }

            resolve(transformedData);
          }
        } else {
          data = mockProductivityData;

          const transformedData: TeamProductivity = {
            change_percentage: data.change_percentage,
            productivity: data.productivity,
            distribution:
              data.members?.map((member) => ({
                id: member.id,
                name: member.member_profile.name,
                meetings_time: member.meetings_time,
                deep_work: member.deep_work,
                transition_time: member.transition_time,
                buffers: member.buffers,
              })) || [],
          };

          if (
            transformedData.distribution &&
            params.sort_by &&
            params.sort_order
          ) {
            transformedData.distribution.sort((a, b) => {
              const aValue = a[params.sort_by as keyof typeof a] as number;
              const bValue = b[params.sort_by as keyof typeof b] as number;

              if (params.sort_order === 'asc') {
                return aValue - bValue;
              } else {
                return bValue - aValue;
              }
            });
          }

          resolve(transformedData);
        }
      }, 100);
    });
  },
};
