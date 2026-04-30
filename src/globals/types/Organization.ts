import { ProfileType } from '../constants/profile';
import { Permission } from '../constants/permissions';

export type Organization = {
  organization_id: string;
  organization_name: string;
  id?: string; // added for compatibility
  role: ProfileType;
  status: string;
  member_id: string;
  type: string;
  permissions: Permission[];
};
