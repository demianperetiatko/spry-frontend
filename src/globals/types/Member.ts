export type Member = {
  name: string | null;
  email: string;
  role: string[];
  photo_url: string | null;
  id: number;
  teams: Array<MemberTeam>;
  cost: number | null;
  status: MemberStatus;
};

export interface MembersResponse {
  count: number;
  limit: number;
  offset: number;
  results: Member[];
}

export type MemberTeam = {
  team_id: number;
  team_name: string;
  is_manager: boolean;
};

export type MemberStatus = 'active' | 'pending';
