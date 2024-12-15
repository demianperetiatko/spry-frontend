export type SideBarMenuItem = {
  label: string;
  icon?: string;
  path: string;
  separate?: boolean;
  subMenu?: SideBarMenu;
};

export type SideBarMenu = Array<SideBarMenuItem>;
