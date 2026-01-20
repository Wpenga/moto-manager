export interface AdminUser {
  id: number;
  username: string;
  nickname?: string;
  roleId: number;
  roleName: string;
  status: number;
  createTime: string;
  lastLoginTime?: string;
  ipAddr?: string;
}

export interface AdminRole {
  id: number;
  roleName: string;
  permissions: string[];
  status: number;
  createTime: string;
}

export interface LoginParams {
  username: string;
  password: string;
  captcha?: string;
}

export interface LoginResult {
  token: string;
  adminInfo: AdminUser;
}

export interface OperationLog {
  id: number;
  adminId: number;
  adminName: string;
  operation: string;
  module: string;
  ipAddr: string;
  createTime: string;
}

export interface PermissionItem {
  key: string;
  title: string;
  children?: PermissionItem[];
}

export const PERMISSIONS = {
  DASHBOARD_VIEW: 'dashboard:view',
  USER_LIST: 'user:list',
  USER_DETAIL: 'user:detail',
  USER_DISABLE: 'user:disable',
  QUESTION_LIST: 'question:list',
  QUESTION_ADD: 'question:add',
  QUESTION_EDIT: 'question:edit',
  QUESTION_DELETE: 'question:delete',
  QUESTION_IMPORT: 'question:import',
  VIDEO_LIST: 'video:list',
  VIDEO_ADD: 'video:add',
  VIDEO_EDIT: 'video:edit',
  VIDEO_DELETE: 'video:delete',
  DRIVING_SCHOOL_LIST: 'drivingSchool:list',
  DRIVING_SCHOOL_ADD: 'drivingSchool:add',
  DRIVING_SCHOOL_EDIT: 'drivingSchool:edit',
  DRIVING_SCHOOL_DELETE: 'drivingSchool:delete',
  VIP_PACKAGE_LIST: 'vipPackage:list',
  VIP_PACKAGE_ADD: 'vipPackage:add',
  VIP_PACKAGE_EDIT: 'vipPackage:edit',
  VIP_PACKAGE_DELETE: 'vipPackage:delete',
  VIP_ORDER_LIST: 'vipOrder:list',
  VIP_ORDER_EXPORT: 'vipOrder:export',
  ADMIN_LIST: 'admin:list',
  ADMIN_ADD: 'admin:add',
  ADMIN_EDIT: 'admin:edit',
  ADMIN_DELETE: 'admin:delete',
  ADMIN_RESET_PASSWORD: 'admin:resetPassword',
  ROLE_LIST: 'role:list',
  ROLE_ADD: 'role:add',
  ROLE_EDIT: 'role:edit',
  ROLE_DELETE: 'role:delete',
  LOG_LIST: 'log:list',
  LOG_EXPORT: 'log:export',
} as const;
