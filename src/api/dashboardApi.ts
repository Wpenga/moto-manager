import { request } from './index';
import { DashboardDataRes, TimeRangeType } from '@/types';

export const getDashboardSummary = (timeRange?: TimeRangeType) => {
  return request<{ data: any }>({
    url: '/dashboard/summary',
    method: 'get',
    params: { timeRange },
  });
};

export const getDashboardData = (timeRange?: TimeRangeType) => {
  return request<{ data: DashboardDataRes }>({
    url: '/dashboard/data',
    method: 'get',
    params: { timeRange },
  });
};

export const getUserFlow = (params: { startTime?: string; endTime?: string }) => {
  return request<{ data: any[] }>({
    url: '/dashboard/user-flow',
    method: 'get',
    params,
  });
};

export const getStudyTimeDistribution = (params: { startTime?: string; endTime?: string }) => {
  return request<{ data: any[] }>({
    url: '/dashboard/study-time',
    method: 'get',
    params,
  });
};

export const getQuestionAccuracy = (params: { startTime?: string; endTime?: string }) => {
  return request<{ data: any[] }>({
    url: '/dashboard/question-accuracy',
    method: 'get',
    params,
  });
};

export const getVideoPlayTop = (params: { startTime?: string; endTime?: string }) => {
  return request<{ data: any[] }>({
    url: '/dashboard/video-play-top',
    method: 'get',
    params,
  });
};

export const getSalesTrend = (params: { startTime?: string; endTime?: string }) => {
  return request<{ data: any[] }>({
    url: '/dashboard/sales-trend',
    method: 'get',
    params,
  });
};

export const exportChartData = (chartType: string, params: { startTime?: string; endTime?: string }) => {
  return request({
    url: `/dashboard/export/${chartType}`,
    method: 'get',
    params,
    responseType: 'blob',
  });
};
