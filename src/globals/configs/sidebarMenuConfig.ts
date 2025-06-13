import { SideBarMenu } from 'components/navigation/Sidebar/types';
import { PROFILE_TYPES } from 'globals/constants/profile';

const sidebarMenuConfig: SideBarMenu = [
  {
    icon: 'RiHome2Line',
    label: 'Home',
    path: 'home',
  },
  {
    icon: 'RiGitForkLine',
    label: 'Organization',
    path: 'team-view',
    separate: true,
    separatorLabel: 'Meetings Analytics',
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
  },
  {
    icon: 'RiSettingsLine',
    label: 'Settings',
    path: 'settings',
    subMenu: [
      { label: 'Members', path: 'members' },
      { label: 'Teams', path: 'teams' },
      {
        label: 'Meetings costs',
        path: 'meetings-costs',
        allowedProfileTypes: [PROFILE_TYPES.owner],
      },
      { label: 'Profile', path: 'profile', separate: true },
    ],
  },
];

export default sidebarMenuConfig;
