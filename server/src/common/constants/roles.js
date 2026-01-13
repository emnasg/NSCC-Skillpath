export const ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

export const ROLE_PERMISSIONS = {
  [ROLES.USER]: ['read:own', 'write:own'],
  [ROLES.ADMIN]: ['read:all', 'write:all', 'delete:all'],
};

