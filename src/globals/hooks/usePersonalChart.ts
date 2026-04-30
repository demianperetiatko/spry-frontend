import { useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_STALE_TIME } from 'globals/constants';
import { personalChartService } from 'globals/services/personalChartService';
import {
  PersonalAnalyticsInsightsParams,
  PersonalAnalyticsParams,
} from 'globals/services/personalChartServiceTypes';
import { useSelectedOrganizationId } from './useSelectedOrganizationId';

const PERSONAL_ANALYTICS_CHART_KEY = 'personalAnalyticsChart';

export const PERSONAL_CHART_QUERY_KEYS = {
  personalTimeAndCost: [PERSONAL_ANALYTICS_CHART_KEY, 'personalTimeAndCost'],
  personalParticipants: [PERSONAL_ANALYTICS_CHART_KEY, 'personalParticipants'],
  personalMeetingsByParticipants: [
    PERSONAL_ANALYTICS_CHART_KEY,
    'personalMeetingsByParticipants',
  ],
  personalMemberStats: [PERSONAL_ANALYTICS_CHART_KEY, 'personalMemberStats'],
  personalKPI: [PERSONAL_ANALYTICS_CHART_KEY, 'personalKPI'],
  personalProductivity: [PERSONAL_ANALYTICS_CHART_KEY, 'personalProductivity'],
} as const;

export const usePersonalChartsRefresh = () => {
  const queryClient = useQueryClient();

  const refreshAllPersonalCharts = () => {
    queryClient.refetchQueries({
      queryKey: [PERSONAL_ANALYTICS_CHART_KEY],
    });
  };

  return { refreshAllPersonalCharts };
};

export const usePersonalKPI = (
  params: PersonalAnalyticsParams,
  enabled = true,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    enabled &&
      params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      organizationId,
  );

  return useQuery({
    queryKey: [
      ...PERSONAL_CHART_QUERY_KEYS.personalKPI,
      params,
      organizationId,
    ],
    queryFn: () => personalChartService.getPersonalKPI(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const usePersonalTimeAndCost = (
  params: PersonalAnalyticsInsightsParams,
  enabled = true,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    enabled &&
      params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      organizationId,
  );

  return useQuery({
    queryKey: [
      ...PERSONAL_CHART_QUERY_KEYS.personalTimeAndCost,
      params,
      organizationId,
    ],
    queryFn: () =>
      personalChartService.getPersonalTimeAndCost(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const usePersonalParticipantsDistribution = (
  params: PersonalAnalyticsInsightsParams,
  enabled = true,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    enabled &&
      params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      organizationId,
  );

  return useQuery({
    queryKey: [
      ...PERSONAL_CHART_QUERY_KEYS.personalParticipants,
      params,
      organizationId,
    ],
    queryFn: () =>
      personalChartService.getPersonalParticipantsDistribution(
        params,
        organizationId,
      ),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const usePersonalMeetingsByParticipants = (
  params: PersonalAnalyticsInsightsParams,
  enabled = true,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    enabled &&
      params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      organizationId,
  );

  return useQuery({
    queryKey: [
      ...PERSONAL_CHART_QUERY_KEYS.personalMeetingsByParticipants,
      params,
      organizationId,
    ],
    queryFn: () =>
      personalChartService.getPersonalMeetingsByParticipants(
        params,
        organizationId,
      ),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const usePersonalMemberActivity = (
  params: PersonalAnalyticsInsightsParams,
  enabled = true,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    enabled &&
      params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      params.type &&
      params.sort_by &&
      params.sort_order &&
      organizationId,
  );

  return useQuery({
    queryKey: [
      ...PERSONAL_CHART_QUERY_KEYS.personalMemberStats,
      params,
      organizationId,
    ],
    queryFn: () =>
      personalChartService.getPersonalActivity(params, organizationId),
    enabled: isParamsValid,
    staleTime: QUERY_STALE_TIME,
  });
};

export const usePersonalProductivity = (
  params: PersonalAnalyticsParams,
  enabled = true,
) => {
  const { selectedOrgId: organizationId } = useSelectedOrganizationId();

  const isParamsValid = Boolean(
    enabled &&
      params.member_id !== null &&
      params.member_id !== undefined &&
      params.start_date &&
      params.end_date &&
      organizationId,
  );

  return useQuery({
    queryKey: [
      ...PERSONAL_CHART_QUERY_KEYS.personalProductivity,
      params,
      organizationId,
    ],
    queryFn: () =>
      personalChartService.getPersonalProductivity(params, organizationId),
    enabled: isParamsValid,
    placeholderData: (previousData) => previousData,
    staleTime: QUERY_STALE_TIME,
  });
};
