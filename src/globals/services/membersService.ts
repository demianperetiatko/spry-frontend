import apiClient from 'globals/apiClient';
import { Member } from 'globals/types/Member';

type GetMembersResponse = {
  data: Member[];
  total_count: number;
};

export const membersService = {
  getMembers: (): Promise<GetMembersResponse> => {
    return apiClient.get('/member/').then(({ data }) => data);
  },

  sendInvitations: (values: { emails: string[] }) => {
    return apiClient.post('/member/', values);
  },

  deleteMember: (memberId: number): Promise<void> => {
    return apiClient.delete(`/member/${memberId}`);
  },
};
