import { ParsedMember } from 'globals/services/teamsService';
import { MemberOption } from './dialogs/MemberPicker/MemberPicker';

export const parseTeamMembers = (
  teamMembers: MemberOption[],
): ParsedMember[] => {
  return teamMembers.map((member) => ({
    user_id: member.value,
    role: member.isManager ? 'manager' : 'member',
  }));
};
