export const PROFILE_TYPES = {
  admin: 'admin',
  manager: 'manager',
  member: 'member',
} as const;

export type ProfileType = keyof typeof PROFILE_TYPES;

export const PROFILE_TYPES_MAP: Record<ProfileType, readonly ProfileType[]> = {
  [PROFILE_TYPES.admin]: [
    PROFILE_TYPES.admin,
    PROFILE_TYPES.manager,
    PROFILE_TYPES.member,
  ],
  [PROFILE_TYPES.manager]: [PROFILE_TYPES.manager, PROFILE_TYPES.member],
  [PROFILE_TYPES.member]: [PROFILE_TYPES.member],
};
