import { request } from './index';
import { UserListParams, UserListRes, UserDetail, UserBehavior } from '@/types';

export const getUserList = (params: UserListParams) => {
  return request<{ data: UserListRes }>({
    url: '/user/list',
    method: 'get',
    params,
  });
};

export const getUserDetail = (userId: number) => {
  return request<{ data: UserDetail }>({
    url: `/user/detail/${userId}`,
    method: 'get',
  });
};

export const changeUserStatus = (userId: number, status: 0 | 1) => {
  return request({
    url: '/user/change-status',
    method: 'post',
    data: { userId, status },
  });
};

export const getUserBehavior = (userId: number, behaviorType?: string) => {
  return request<{ data: UserBehavior[] }>({
    url: `/user/behavior/${userId}`,
    method: 'get',
    params: { behaviorType },
  });
};

export const getUserQuestionRecord = (userId: number) => {
  return request<{ data: any }>({
    url: `/user/question-record/${userId}`,
    method: 'get',
  });
};

export const getUserVideoRecord = (userId: number) => {
  return request<{ data: any }>({
    url: `/user/video-record/${userId}`,
    method: 'get',
  });
};

export const getUserDrivingSchoolRecord = (userId: number) => {
  return request<{ data: any }>({
    url: `/user/driving-school-record/${userId}`,
    method: 'get',
  });
};

export const exportUserList = (params: UserListParams) => {
  return request({
    url: '/user/export',
    method: 'get',
    params,
    responseType: 'blob',
  });
};
