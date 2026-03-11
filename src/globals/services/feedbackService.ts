import apiClient from 'globals/apiClient';

export const feedbackService = {
  sendFeedback: async (message: string): Promise<void> => {
    await apiClient.post('/feedback', { message });
  },
};
