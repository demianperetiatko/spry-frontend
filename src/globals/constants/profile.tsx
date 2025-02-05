export const PROFILE_TYPES = {
  owner: 'owner',
  manager: 'manager',
  member: 'member',
} as const;

export type ProfileType = keyof typeof PROFILE_TYPES;
