import { ParsedMember } from 'globals/services/teamsService';
import { MemberOption } from './dialogs/MemberPicker/MemberPicker';

export const parseTeamMembers = (
  teamMembers: MemberOption[],
  managerId,
): ParsedMember[] => {
  return teamMembers.map((member) => ({
    member_id: member.value,
    type: member.value === managerId ? 'manager' : 'member',
  }));
};
