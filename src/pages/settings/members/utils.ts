import { DefaultOptionProps } from 'components/forms/Select/DefaultOption';
import { MemberTeam } from 'globals/types/Member';

export const memberTeamsToOptions = (
  teams: MemberTeam[],
): DefaultOptionProps[] => {
  return teams.map((team) => ({
    label: team.team_name,
    value: team.team_id,
    isFixed: team.is_manager,
  }));
};

export const optionsToMemberTeams = (
  options: DefaultOptionProps[],
): MemberTeam[] => {
  return options.map((option) => ({
    team_id: option.value as number,
    team_name: option.label,
    is_manager: option.isFixed ?? false,
  }));
};
