import { PERMISSIONS } from '@/types/auth';

type PermissionKey = keyof typeof PERMISSIONS;

export const hasPermission = (permission: string): boolean => {
  if (typeof window === 'undefined') return false;
  const permissions = localStorage.getItem('admin_permissions');
  if (!permissions) return false;
  const permissionList = JSON.parse(permissions);
  return permissionList.includes(permission);
};

export const hasAnyPermission = (permissionList: string[]): boolean => {
  return permissionList.some(p => hasPermission(p));
};

export const hasAllPermissions = (permissionList: string[]): boolean => {
  return permissionList.every(p => hasPermission(p));
};

export const checkPermission = (permission: string): void => {
  if (!hasPermission(permission)) {
    throw new Error('没有权限访问');
  }
};

export const getPermissionList = (): string[] => {
  if (typeof window === 'undefined') return [];
  const permissions = localStorage.getItem('admin_permissions');
  return permissions ? JSON.parse(permissions) : [];
};

export const setPermissionList = (permissions: string[]): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('admin_permissions', JSON.stringify(permissions));
  }
};

export const isSuperAdmin = (): boolean => {
  const roleId = localStorage.getItem('admin_role_id');
  return roleId === '1';
};
