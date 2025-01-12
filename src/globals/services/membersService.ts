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

  // mocks until backend is ready
  deleteMember: (memberId: number): Promise<void> => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  },

  // editMember: (memberId: string): Promise<void> => {
  //   return new Promise<void>((resolve) => {
  //     setTimeout(() => {
  //     resolve();
  //     }, 3000);
  //   });
  // },
};
