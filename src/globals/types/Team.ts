export type TeamListItem = {
  id: number;
  name: string;
  team_members_count: number;
  manager_email: string;
  manager_name: string | null;
  manager_id: number;
  manager_photo: string | null;
};

export type TeamMember = {
  id: number;
  member_id: number;
  email: string;
  name: string | null;
  photo_url: string | null;
  type: 'manager' | 'member';
};

export type TeamDetails = {
  id: number;
  name: string;
  team_members: TeamMember[];
};
