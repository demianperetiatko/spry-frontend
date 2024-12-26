import apiClient from 'globals/apiClient';
import { useMutation } from '@tanstack/react-query';

type InviteMembersRequestValues = {
  emails: string[];
};

const sendInvitationsRequest = (values: InviteMembersRequestValues) => {
  return apiClient.post('/team/', values);
};

export const useInviteMembers = () => {
  return useMutation({
    mutationFn: sendInvitationsRequest,
  });
};
