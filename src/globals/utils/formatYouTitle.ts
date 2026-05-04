import {
  TeamInsightAttendee,
  TeamInsightCollaboration,
  TeamInsightMember,
  TeamInsightOrganizer,
} from 'globals/services/teamChartServiceTypes';
import { Member, TeamMember } from 'globals/types';

const formatYouTitle = (
  profileId: number | string | undefined,
  memberId: number | string | undefined,
) => (profileId === memberId ? ' (You)' : '');

const formatYouTeamInsightMembers = (
  profileId: number | string | undefined,
  data: TeamInsightMember[] | TeamInsightAttendee[] | TeamInsightOrganizer[],
) => {
  return data.map((item) => {
    if (!item.member_profile) return item;
    return {
      ...item,
      member_profile: {
        ...item.member_profile,
        name:
          item.member_profile.name +
          formatYouTitle(profileId, item.member_profile.id),
      },
    };
  });
};

const formatYouTeamInsightCollaboration = (
  profileId: number | string | undefined,
  data: TeamInsightCollaboration[],
) => {
  return data.map((item) => {
    if (!item.team_manager_profile) return item;
    return {
      ...item,
      team_manager_profile: {
        ...item.team_manager_profile,
        name: item.team_manager_profile.name
          ? item.team_manager_profile.name +
            formatYouTitle(profileId, item.team_manager_profile.id)
          : 'Manager not set',
      },
    };
  });
};

const formatYouMembers = (
  profileId: number | string | undefined,
  data: Member[],
) => {
  return data.map((item) => ({
    ...item,
    name: (item.name || '') + formatYouTitle(profileId, item.id),
  }));
};

const formatYouTeamMember = (
  profileId: number | string | undefined,
  data: TeamMember,
) => {
  return {
    ...data,
    name: (data.name || '') + formatYouTitle(profileId, data.user_id),
  };
};

export {
  formatYouTitle,
  formatYouTeamInsightMembers,
  formatYouTeamInsightCollaboration,
  formatYouMembers,
  formatYouTeamMember,
};
