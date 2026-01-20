export interface VipPackageItem {
  id: number;
  packageName: string;
  price: number;
  discountPrice?: number;
  validDays: number;
  rights: VipRight[];
  status: 0 | 1;
  sort: number;
  createTime: string;
}

export interface VipRight {
  key: string;
  label: string;
}

export interface VipPackageFormData {
  packageName: string;
  price: number;
  discountPrice?: number;
  validDays: number;
  rights: VipRight[];
  status: 0 | 1;
  sort: number;
}

export interface VipOrderItem {
  id: number;
  orderNo: string;
  userId: number;
  userPhone: string;
  packageId: number;
  packageName: string;
  payAmount: number;
  payTime?: string;
  orderStatus: 0 | 1 | 2;
  expireTime?: string;
  createTime: string;
}

export interface VipOrderListParams {
  pageNum: number;
  pageSize: number;
  orderStatus?: 0 | 1 | 2;
  startTime?: string;
  endTime?: string;
  keyword?: string;
}

export interface VipOrderListRes {
  list: VipOrderItem[];
  total: number;
}

export const ORDER_STATUS_MAP = {
  0: '待支付',
  1: '已支付',
  2: '已过期',
} as const;

export const VIP_RIGHTS_OPTIONS = [
  { key: 'all_video', label: '解锁全部视频' },
  { key: 'all_question', label: '解锁全部题库' },
  { key: 'priority_booking', label: '优先预约驾校' },
  { key: 'no_ad', label: '无广告打扰' },
  { key: 'ai_analysis', label: 'AI答题分析' },
];
