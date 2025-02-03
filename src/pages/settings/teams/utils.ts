import { ParsedMember } from 'globals/services/teamsService';
import { MemberOption } from './dialogs/MemberPicker/MemberPicker';

export const parseTeamMembers = (
  teamMembers: MemberOption[],
): ParsedMember[] => {
  return teamMembers.map((member) => ({
    member_id: member.value,
    type: member.isManager ? 'manager' : 'member',
  }));
};
