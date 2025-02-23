import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';

export type AgendaTemplate = {
  id: number;
  title: string;
  description: string;
};

export const agendaService = {
  getTemplates: (): Promise<AgendaTemplate[]> => {
    return apiClient.get('/agenda').then(({ data }) => data);
  },

  getTemplate: (id: number): Promise<AgendaTemplate> => {
    return apiClient.get(`/agenda/${id}/`).then(({ data }) => data);
  },

  createTemplate: (
    template: Omit<AgendaTemplate, 'id'>,
  ): Promise<AxiosResponse> => {
    return apiClient.post('/agenda', template);
  },

  updateTemplate: (
    id: number,
    template: Omit<AgendaTemplate, 'id'>,
  ): Promise<AxiosResponse> => {
    return apiClient.put(`/agenda/${id}/`, template);
  },

  deleteTemplate: (id: number): Promise<AxiosResponse> => {
    return apiClient.delete(`/agenda/${id}/`);
  },
};
