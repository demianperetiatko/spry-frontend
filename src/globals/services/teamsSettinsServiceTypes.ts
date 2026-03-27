import { KeyPath } from '../../components/DataTable/DataTable';
import { TeamListItem } from '../types';

export type TeamListSettingsTableParams = {
  sort_by: KeyPath<
    Pick<TeamListItem, 'name' | 'manager_email' | 'members_count'>
  >;
  sort_order: 'asc' | 'desc';
};
