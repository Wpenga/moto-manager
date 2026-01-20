import { request } from './index';
import { VipPackageFormData, VipOrderListParams, VipOrderListRes } from '@/types';

export const getVipPackageList = () => {
  return request<{ data: any[] }>({
    url: '/vip/package/list',
    method: 'get',
  });
};

export const getVipPackageDetail = (id: number) => {
  return request<{ data: any }>({
    url: `/vip/package/detail/${id}`,
    method: 'get',
  });
};

export const addVipPackage = (data: VipPackageFormData) => {
  return request({
    url: '/vip/package/add',
    method: 'post',
    data,
  });
};

export const editVipPackage = (id: number, data: VipPackageFormData) => {
  return request({
    url: `/vip/package/edit/${id}`,
    method: 'post',
    data,
  });
};

export const deleteVipPackage = (id: number) => {
  return request({
    url: `/vip/package/delete/${id}`,
    method: 'post',
  });
};

export const batchUpdateVipPackageStatus = (ids: number[], status: 0 | 1) => {
  return request({
    url: '/vip/package/batch-status',
    method: 'post',
    data: { ids, status },
  });
};

export const getVipOrderList = (params: VipOrderListParams) => {
  return request<{ data: VipOrderListRes }>({
    url: '/vip/order/list',
    method: 'get',
    params,
  });
};

export const getVipOrderDetail = (id: number) => {
  return request<{ data: any }>({
    url: `/vip/order/detail/${id}`,
    method: 'get',
  });
};

export const exportVipOrder = (params: VipOrderListParams) => {
  return request({
    url: '/vip/order/export',
    method: 'get',
    params,
    responseType: 'blob',
  });
};

export const getVipStats = (params: { startTime?: string; endTime?: string }) => {
  return request<{ data: any }>({
    url: '/vip/stats',
    method: 'get',
    params,
  });
};
