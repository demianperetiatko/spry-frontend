export type Team = {
  id: number;
  name: string;
  team_members_count: number;
  manager_email: string;
  manager_name: string | null;
  manager_id: number;
  manager_photo: string | null;
};
