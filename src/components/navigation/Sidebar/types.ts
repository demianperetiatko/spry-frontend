import { ProfileType } from 'globals/constants/profile';

export type SideBarMenuItem = {
  label: string;
  icon?: string;
  path: string;
  separate?: boolean;
  separatorLabel?: string;
  amplitudeEvent?: AmplitudeEvent;
  subMenu?: SideBarMenu;
  allowedProfileTypes?: ProfileType[];
};

export type AmplitudeEvent = {
  eventName: string;
  eventProperties?: Record<string, string>;
};

export type SideBarMenu = Array<SideBarMenuItem>;
