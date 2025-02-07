export type Member = {
  name: string | null;
  email: string;
  photo_url: string | null;
  id: number;
  department: string;
  team: string;
  cost: string;
  status: MemberStatus;
};

export type MemberStatus = 'active' | 'pending';
