import { Member } from './Member';

export type Team = {
  id: number;
  name: string;
  members: number;
  manager: Member;
};
