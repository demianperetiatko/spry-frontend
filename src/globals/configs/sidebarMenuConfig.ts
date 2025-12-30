import { SideBarMenu } from 'components/navigation/Sidebar/types';
import { PROFILE_TYPES } from 'globals/constants/profile';

const sidebarMenuConfig: SideBarMenu = [
  {
    icon: 'RiHome2Line',
    label: 'Home',
    path: 'home',
    amplitudeEvent: {
      eventName: 'Analytics - Opened',
      eventProperties: { Source: 'Sidebar', Type: 'Home' },
    },
  },
  {
    icon: 'RiGitForkLine',
    label: 'Organization',
    path: 'team-view',
    separate: true,
    separatorLabel: 'Meetings Analytics',
    amplitudeEvent: {
      eventName: 'Analytics - Opened',
      eventProperties: { Source: 'Sidebar', Type: 'Organization' },
    },
  },
  // {
  //   icon: 'RiGroup3Line',
  //   label: 'Team',
  //   path: 'team-view',
  //   separate: true,
  //   separatorLabel: 'Meetings Analytics',
  // },
  {
    icon: 'RiAccountCircleLine',
    label: 'Member',
    path: 'personal-analytics',
    amplitudeEvent: {
      eventName: 'Analytics - Opened',
      eventProperties: { Source: 'Sidebar', Type: 'Members' },
    },
  },
  {
    icon: 'RiSettingsLine',
    label: 'Settings',
    path: 'settings',
    amplitudeEvent: {
      eventName: 'Settings Members - Screen Opened',
      eventProperties: { Source: 'Settings Launch' },
    },
    subMenu: [
      {
        label: 'Members',
        path: 'members',
        amplitudeEvent: {
          eventName: 'Settings Members - Screen Opened',
          eventProperties: { Source: 'Intentional' },
        },
      },
      {
        label: 'Teams',
        path: 'teams',
        amplitudeEvent: {
          eventName: 'Settings Team - Screen Opened',
        },
      },
      {
        label: 'Meetings costs',
        path: 'meetings-costs',
        allowedProfileTypes: [PROFILE_TYPES.admin],
        amplitudeEvent: {
          eventName: 'Settings Meetings Costs - Screen Opened',
        },
      },
      {
        label: 'Profile',
        path: 'profile',
        separate: true,
        amplitudeEvent: {
          eventName: 'Settings Profile - Screen Opened',
        },
      },
    ],
  },
];

export default sidebarMenuConfig;
