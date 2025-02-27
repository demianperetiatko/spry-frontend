import { ProfileType } from 'globals/constants/profile';

export type SideBarMenuItem = {
  label: string;
  icon?: string;
  path: string;
  separate?: boolean;
  separatorLabel?: string;
  subMenu?: SideBarMenu;
  allowedProfileTypes?: ProfileType[];
};

export type SideBarMenu = Array<SideBarMenuItem>;
