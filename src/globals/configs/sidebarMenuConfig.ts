import { SideBarMenu } from 'components/navigation/Sidebar/types';
import { PROFILE_TYPES } from 'globals/constants/profile';
import { AMPLITUDE_EVENTS } from 'globals/constants/amplitudeEvents';

const sidebarMenuConfig: SideBarMenu = [
  {
    icon: 'RiHome2Line',
    label: 'Home',
    path: 'home',
    amplitudeEvent: AMPLITUDE_EVENTS.ANALYTICS_OPENED_SIDEBAR_HOME,
  },
  {
    icon: 'RiGitForkLine',
    label: 'Organization',
    path: 'team-view',
    separate: true,
    separatorLabel: 'Meetings Analytics',
    amplitudeEvent: AMPLITUDE_EVENTS.ANALYTICS_OPENED_ORGANIZATION,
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
    amplitudeEvent: AMPLITUDE_EVENTS.ANALYTICS_OPENED_SIDEBAR_MEMBERS,
  },
  {
    icon: 'RiSettingsLine',
    label: 'Settings',
    path: 'settings',
    amplitudeEvent:
      AMPLITUDE_EVENTS.SETTINGS_MEMBERS_SCREEN_OPENED_SETTINGS_LAUNCH,
    subMenu: [
      {
        label: 'Members',
        path: 'members',
        amplitudeEvent:
          AMPLITUDE_EVENTS.SETTINGS_MEMBERS_SCREEN_OPENED_INTENTIONAL,
      },
      {
        label: 'Teams',
        path: 'teams',
        amplitudeEvent: AMPLITUDE_EVENTS.SETTINGS_TEAM_SCREEN_OPENED,
      },
      {
        label: 'Meetings costs',
        path: 'meetings-costs',
        allowedProfileTypes: [PROFILE_TYPES.admin],
        amplitudeEvent: AMPLITUDE_EVENTS.SETTINGS_MEETINGS_COSTS_SCREEN_OPENED,
      },
      {
        label: 'Insights',
        path: 'insights',
      },
      {
        label: 'Profile',
        path: 'profile',
        separate: true,
        amplitudeEvent: AMPLITUDE_EVENTS.SETTINGS_PROFILE_SCREEN_OPENED,
      },
    ],
  },
];

export default sidebarMenuConfig;
