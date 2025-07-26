import { AxiosResponse } from 'axios';
import apiClient from 'globals/apiClient';
import { Member } from 'globals/types/Member';
import { parseISO, parse, format } from 'date-fns';

type TypeValue = 'time' | 'percent' | 'count' | 'currency';

export type HomePageKPI = {
  key: string;
  title: string;
  value?: number;
  change?: string;
  positive: boolean;
  type_value: TypeValue;
};

export type Meeting = {
  id: number;
  name: string;
  start_time: string;
  end_time: string;
  date: string;
  members: Member[];
  organizer: Member;
  is_organizer: boolean;
  invitation_sent: boolean;
};

export type HomePageMeetings = {
  meetings: Meeting[];
  count_all_events: number;
};

export type TimeSlotData = {
  startTime: string;
  endTime: string;
  date: string;
  duration: number;
};

export type TimeSlot = TimeSlotData & {
  id: string;
};

const timeSlotMapper = {
  addIds: (slots: TimeSlotData[]): TimeSlot[] => {
    return slots.map((slot) => ({
      ...slot,
      id: getTimeSlotId(slot),
    }));
  },

  toApiFormat: (slots: TimeSlot[]) => {
    return slots.map((slot) => ({
      start_time: format(
        parse(slot.startTime, 'HH:mm:ss', parseISO(slot.date)),
        "yyyy-MM-dd'T'HH:mm:ss",
      ),
      end_time: format(
        parse(slot.endTime, 'HH:mm:ss', parseISO(slot.date)),
        "yyyy-MM-dd'T'HH:mm:ss",
      ),
    }));
  },
};

const getTimeSlotId = (slot: TimeSlotData): string => {
  const referenceDate = parseISO(slot.date);
  const startDateTime = parse(slot.startTime, 'HH:mm:ss', referenceDate);
  const endDateTime = parse(slot.endTime, 'HH:mm:ss', referenceDate);

  return `${startDateTime.toISOString()}-${endDateTime.toISOString()}`;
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
      .then(({ data }) => data.data)
      .catch(homeService._handleErrors);
  },

  getTimeSlots: (): Promise<TimeSlot[]> => {
    return apiClient
      .get('/home/deep-work/time-slot')
      .then(({ data }) => {
        return timeSlotMapper.addIds(data.slots);
      })
      .catch(homeService._handleErrors);
  },

  reserveTimeSlots: (timeSlots: TimeSlot[]): Promise<AxiosResponse> => {
    return apiClient
      .post('/home/deep-work/time-slot', timeSlotMapper.toApiFormat(timeSlots))
      .catch(homeService._handleErrors);
  },

  getMeetings: (): Promise<HomePageMeetings[]> => {
    return apiClient
      .get('/home/meetings')
      .then(({ data }) => data.data)
      .catch(homeService._handleErrors);
  },
};
