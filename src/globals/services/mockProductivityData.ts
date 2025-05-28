import { TeamProductivity } from './teamChartServiceTypes';
import { PersonalProductivity } from './personalChartServiceTypes';

export const mockProductivityData: TeamProductivity = {
  change_percentage: 15,
  productivity: [
    {
      title: 'meetings_time',
      value: 25,
      change: 12,
      positive: false,
    },
    {
      title: 'deep_work',
      value: 45,
      change: 8,
      positive: true,
    },
    {
      title: 'transition_time',
      value: 20,
      change: 5,
      positive: false,
    },
    {
      title: 'buffers',
      value: 10,
      change: 3,
      positive: true,
    },
  ],
  members: [
    {
      id: '1',
      member_profile: {
        name: 'Demian Peretiatko',
        email: 'demian@spry.com',
        photo_url: null,
      },
      meetings_time: 25,
      deep_work: 30,
      transition_time: 30,
      buffers: 15,
    },
    {
      id: '2',
      member_profile: {
        name: 'Oles Dobosevych',
        email: 'oles@spry.com',
        photo_url: null,
      },
      meetings_time: 20,
      deep_work: 35,
      transition_time: 25,
      buffers: 20,
    },
    {
      id: '3',
      member_profile: {
        name: 'Darka Azhnyuk',
        email: 'darka@spry.com',
        photo_url: null,
      },
      meetings_time: 25,
      deep_work: 25,
      transition_time: 30,
      buffers: 20,
    },
    {
      id: '4',
      member_profile: {
        name: 'Bohdan Dobosevych',
        email: 'bohdan@spry.com',
        photo_url: null,
      },
      meetings_time: 30,
      deep_work: 20,
      transition_time: 35,
      buffers: 15,
    },
    {
      id: '5',
      member_profile: {
        name: 'Bohdan Dobosevych',
        email: 'bohdan@spry.com',
        photo_url: null,
      },
      meetings_time: 30,
      deep_work: 20,
      transition_time: 35,
      buffers: 15,
    },
    {
      id: '6',
      member_profile: {
        name: 'Bohdan Dobosevych',
        email: 'bohdan@spry.com',
        photo_url: null,
      },
      meetings_time: 30,
      deep_work: 20,
      transition_time: 35,
      buffers: 15,
    },
  ],
};

export const mockPersonalProductivityData: PersonalProductivity = {
  change_percentage: 18,
  productivity: [
    {
      title: 'meetings_time',
      value: 30,
      change: 15,
      positive: false,
    },
    {
      title: 'deep_work',
      value: 42,
      change: 12,
      positive: true,
    },
    {
      title: 'transition_time',
      value: 18,
      change: 3,
      positive: false,
    },
    {
      title: 'buffers',
      value: 10,
      change: 5,
      positive: true,
    },
  ],
};
