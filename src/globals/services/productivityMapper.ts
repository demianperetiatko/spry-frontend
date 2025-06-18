import {
  OrganizationProductivity,
  OrganizationProductivityItem,
  OrganizationMemberProductivity,
  OrganizationTeamProductivity,
  DeepWorkKPIs,
  TeamProductivityParams,
} from './teamChartServiceTypes';
import {
  PersonalProductivity,
  PersonalProductivityItem,
} from './personalChartServiceTypes';

export type ProductivityApiResponse = {
  productivity: Array<{
    key: keyof DeepWorkKPIs;
    title: string;
    value: number;
    change: string;
    positive: boolean;
  }>;
  data: Array<{
    id: string;
    name?: string;
    member_profile?: {
      name: string;
      email: string;
      photo_url: string | null;
    };
    meetings_time: number;
    deep_work: number;
    transition_time: number;
    buffers: number;
  }>;
};

const transformData = (
  response: ProductivityApiResponse,
): (OrganizationMemberProductivity | OrganizationTeamProductivity)[] => {
  const transformedData: (
    | OrganizationMemberProductivity
    | OrganizationTeamProductivity
  )[] = [];

  if (response.data && response.data.length > 0 && response.data[0]) {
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

const sortData = (
  data: (OrganizationMemberProductivity | OrganizationTeamProductivity)[],
  sortBy: TeamProductivityParams['sort_by'] = 'deep_work',
  sortOrder: TeamProductivityParams['sort_order'] = 'desc',
): (OrganizationMemberProductivity | OrganizationTeamProductivity)[] => {
  return [...data].sort((a, b) => {
    const multiplier = sortOrder === 'desc' ? -1 : 1;
    return (a[sortBy] - b[sortBy]) * multiplier;
  });
};

export const mapProductivityResponse = (
  response: ProductivityApiResponse,
  sortBy: TeamProductivityParams['sort_by'],
  sortOrder: TeamProductivityParams['sort_order'],
): OrganizationProductivity => {
  const productivity: OrganizationProductivityItem[] =
    response.productivity.map((item) => ({
      key: item.key as keyof DeepWorkKPIs,
      title: item.title,
      value: item.value,
      change: item.change,
      positive: item.positive,
    }));

  const transformedData = transformData(response);
  const sortedData = sortData(transformedData, sortBy, sortOrder);

  return {
    change_percentage: response.change_percentage,
    productivity,
    data: sortedData,
  };
};

export const mapPersonalProductivityResponse = (
  response: ProductivityApiResponse,
): PersonalProductivity => {
  const productivity: PersonalProductivityItem[] = response.productivity.map(
    (item) => ({
      key: item.key as keyof DeepWorkKPIs,
      title: item.title,
      value: item.value,
      change: item.change,
      positive: item.positive,
    }),
  );

  return {
    change_percentage: response.change_percentage,
    productivity,
  };
};

export const getDisplayName = (
  item: OrganizationMemberProductivity | OrganizationTeamProductivity,
): string => {
  return 'member_profile' in item ? item.member_profile.name : item.name;
};

export const isMemberData = (
  item: OrganizationMemberProductivity | OrganizationTeamProductivity,
): item is OrganizationMemberProductivity => {
  return 'member_profile' in item;
};
