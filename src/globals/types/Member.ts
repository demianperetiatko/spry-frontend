export type Member = {
  name: string | null;
  email: string;
  role: Array<string>;
  photo_url: string | null;
  id: number;
  teams: Array<MemberTeam>;
  cost: number | null;
  status: MemberStatus;
  role: string[];
};

export type MemberTeam = {
  team_id: number;
  team_name: string;
  is_manager: boolean;
};

export type MemberStatus = 'active' | 'pending';
