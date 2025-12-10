import {
  OrganizationProductivity,
  OrganizationMemberProductivity,
  OrganizationTeamProductivity,
  DeepWorkKPIs,
  TeamProductivityParams,
} from './teamChartServiceTypes';
import { formatYouTitle } from '../utils/formatYouTitle';

export type ProductivityApiResponse = {
  productivity: Array<{
    key: keyof DeepWorkKPIs;
    title: string;
    value: {
      percent: number;
      hours: number;
    };
    change: string;
    positive: boolean;
    type_value: 'productivity';
  }>;
  data: Array<{
    id: string;
    name?: string;
    member_profile?: {
      name: string;
      email: string;
      photo_url: string | null;
    };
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
  }>;
};

const transformData = (
  response: ProductivityApiResponse,
): (OrganizationMemberProductivity | OrganizationTeamProductivity)[] => {
  const transformedData: (
    | OrganizationMemberProductivity
    | OrganizationTeamProductivity
  )[] = [];

  if (response.data && response.data.length > 0) {
    const dataArray = response.data;

    dataArray.forEach((item) => {
      if (item.member_profile) {
        transformedData.push({
          id: item.id,
          member_profile: item.member_profile,
          meetings_time: item.meetings_time,
          deep_work: item.deep_work,
          transition_time: item.transition_time,
          buffers: item.buffers,
        } as OrganizationMemberProductivity);
      } else if (item.name) {
        transformedData.push({
          id: item.id,
          name: item.name,
          meetings_time: item.meetings_time,
          deep_work: item.deep_work,
          transition_time: item.transition_time,
          buffers: item.buffers,
        } as OrganizationTeamProductivity);
      }
    });
  }

  return transformedData;
};

export const mapProductivityResponse = (
  response: ProductivityApiResponse,
  sortBy: TeamProductivityParams['sort_by'],
  sortOrder: TeamProductivityParams['sort_order'],
): OrganizationProductivity => {
  return {
    productivity: response.productivity,
    data: transformData(response),
  };
};

export const getDisplayName = (
  currentProfileId: number | string | undefined,
  item: OrganizationMemberProductivity | OrganizationTeamProductivity,
): string => {
  const name = 'member_profile' in item ? item.member_profile.name : item.name;
  if ('member_profile' in item) {
    return name + formatYouTitle(currentProfileId, item.member_profile.id);
  }
  return name;
};

export const isMemberData = (
  item: OrganizationMemberProductivity | OrganizationTeamProductivity,
): item is OrganizationMemberProductivity => {
  return 'member_profile' in item;
};
