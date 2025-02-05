import { ProfileType } from 'globals/services/profileService';

export type SideBarMenuItem = {
  label: string;
  icon?: string;
  path: string;
  separate?: boolean;
  subMenu?: SideBarMenu;
  allowedProfileTypes?: ProfileType[];
};

export type SideBarMenu = Array<SideBarMenuItem>;
