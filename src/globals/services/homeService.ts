import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { Member } from 'globals/types/Member';

export type HomePageKPI = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
};

export type Meeting = {
  id: number;
  name: string;
  startTime: string;
  endTime: string;
  date: string;
  members: Member[];
  organizer: Member;
  agendaStatus: 'none' | 'requested';
};

export type HomePageMeetings = {
  meetings: Meeting[];
  noAgendaPercent: number;
  noMeetings: boolean;
};

export type TimeSlot = {
  id: number;
  startTime: string;
  endTime: string;
  date: string;
  duration: number;
};

export const homeService = {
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

  getKPI: (): Promise<HomePageKPI[]> => {
    return apiClient
      .get('/home/kpi')
      .then(({ data }) => data)
      .catch(homeService._handleErrors);
  },

  getTimeSlots: (): Promise<TimeSlot[]> => {
    return apiClient
      .get('/home/time-slots')
      .then(({ data }) => data.data)
      .catch(homeService._handleErrors);
  },

  reserveTimeSlots: (timeSlots: TimeSlot[]): Promise<AxiosResponse> => {
    return apiClient
      .post('/home/time-slots', timeSlots)
      .catch(homeService._handleErrors);
  },

  getMeetings: (): Promise<HomePageMeetings[]> => {
    return apiClient
      .get('/home/meetings')
      .then(({ data }) => data.data)
      .catch(homeService._handleErrors);
  },
};
