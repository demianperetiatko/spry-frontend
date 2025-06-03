import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { HomePageMeetings } from './homeService';

export type AgendaTemplate = {
  id: number;
  title: string;
  description: string;
};

export const agendaService = {
  _handleErrors: (error) => {
    if ('errors' in error) {
      let errorText = '';
      for (const key in error.errors) {
        const msg = error.errors[key];
        errorText += `${key}: ${msg}\n`;
      }
      throw new Error(errorText);
    } else {
      throw new Error(error?.response?.data?.detail || 'Something went wrong');
    }
  },

  getTemplates: (): Promise<AgendaTemplate[]> => {
    return apiClient
      .get('/agenda')
      .then(({ data }) => data)
      .catch(agendaService._handleErrors);
  },

  getTemplate: (id: number): Promise<AgendaTemplate> => {
    return apiClient
      .get(`/agenda/${id}/`)
      .then(({ data }) => data)
      .catch(agendaService._handleErrors);
  },

  createTemplate: (
    template: Omit<AgendaTemplate, 'id'>,
  ): Promise<AxiosResponse> => {
    return apiClient
      .post('/agenda', template)
      .catch(agendaService._handleErrors);
  },

  updateTemplate: (
    id: number,
    template: Omit<AgendaTemplate, 'id'>,
  ): Promise<AxiosResponse> => {
    return apiClient
      .put(`/agenda/${id}/`, template)
      .catch(agendaService._handleErrors);
  },

  deleteTemplate: (id: number): Promise<AxiosResponse> => {
    return apiClient
      .delete(`/agenda/${id}/`)
      .catch(agendaService._handleErrors);
  },

  getMeetingsWithoutAgenda: (): Promise<HomePageMeetings> => {
    return apiClient
      .get('/home/agenda-beta')
      .then(({ data }) => data)
      .catch(agendaService._handleErrors);
  },

  addAgenda: (values: {
    meetingId: number;
    agendaContent: string;
  }): Promise<AxiosResponse> => {
    return apiClient
      .post(`/home/agenda-beta/${values.meetingId}/add`, {
        description: values.agendaContent,
      })
      .catch(agendaService._handleErrors);
  },

  requestAgenda: (meetingId: number): Promise<AxiosResponse> => {
    return apiClient
      .post(`/home/agenda-beta/${meetingId}/notify`)
      .catch(agendaService._handleErrors);
  },
};
