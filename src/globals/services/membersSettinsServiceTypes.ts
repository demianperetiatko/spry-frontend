import { Member } from '../types';
import { KeyPath } from '../../components/DataTable/DataTable';

export type MembersSettingsTableParams = {
  sort_by: KeyPath<
    Pick<Member, 'email' | 'cost' | 'role' | 'status' | 'teams'>
  >;
  sort_order: 'asc' | 'desc';
};
