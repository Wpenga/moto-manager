import { request } from './index';
import { LoginParams, LoginResult, AdminUser, OperationLog, AdminRole } from '@/types';

export const login = (data: LoginParams) => {
  return request<{ data: LoginResult }>({
    url: '/auth/login',
    method: 'post',
    data,
  });
};

export const logout = () => {
  return request({
    url: '/auth/logout',
    method: 'post',
  });
};

export const getAdminInfo = () => {
  return request<{ data: AdminUser }>({
    url: '/auth/admin-info',
    method: 'get',
  });
};

export const getAdminList = (params: { pageNum: number; pageSize: number; keyword?: string }) => {
  return request<{ data: { list: AdminUser[]; total: number } }>({
    url: '/admin/list',
    method: 'get',
    params,
  });
};

export const addAdmin = (data: Partial<AdminUser> & { password: string }) => {
  return request({
    url: '/admin/add',
    method: 'post',
    data,
  });
};

export const editAdmin = (id: number, data: Partial<AdminUser>) => {
  return request({
    url: `/admin/edit/${id}`,
    method: 'post',
    data,
  });
};

export const deleteAdmin = (id: number) => {
  return request({
    url: `/admin/delete/${id}`,
    method: 'post',
  });
};

export const resetPassword = (id: number, newPassword: string) => {
  return request({
    url: `/admin/reset-password/${id}`,
    method: 'post',
    data: { newPassword },
  });
};

export const getRoleList = () => {
  return request<{ data: AdminRole[] }>({
    url: '/role/list',
    method: 'get',
  });
};

export const getRoleDetail = (id: number) => {
  return request<{ data: AdminRole }>({
    url: `/role/detail/${id}`,
    method: 'get',
  });
};

export const addRole = (data: Partial<AdminRole>) => {
  return request({
    url: '/role/add',
    method: 'post',
    data,
  });
};

export const editRole = (id: number, data: Partial<AdminRole>) => {
  return request({
    url: `/role/edit/${id}`,
    method: 'post',
    data,
  });
};

export const deleteRole = (id: number) => {
  return request({
    url: `/role/delete/${id}`,
    method: 'post',
  });
};

export const getOperationLogList = (params: { pageNum: number; pageSize: number; keyword?: string; startTime?: string; endTime?: string }) => {
  return request<{ data: { list: OperationLog[]; total: number } }>({
    url: '/log/list',
    method: 'get',
    params,
  });
};

export const exportOperationLog = (params: { startTime?: string; endTime?: string }) => {
  return request({
    url: '/log/export',
    method: 'get',
    params,
    responseType: 'blob',
  });
};
