import apiClient from 'globals/apiClient';

export type GoogleAuthResponse = {
  uri: string;
};

export const authService = {
  authWithGoogle: async (): Promise<GoogleAuthResponse> => {
    const { data } = await apiClient.get<GoogleAuthResponse>('/auth/google');
    return data;
  },
};
