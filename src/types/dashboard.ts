export interface DashboardSummary {
  userTotal: number;
  vipTotal: number;
  questionTotal: number;
  videoTotal: number;
  drivingSchoolTotal: number;
  todayNewUser: number;
  todayVipOrder: number;
  todaySales: number;
  vipRate: number;
  payConversionRate: number;
}

export interface UserFlowItem {
  date: string;
  uv: number;
  pv: number;
  newUser: number;
}

export interface StudyTimeDistribution {
  range: string;
  count: number;
  percentage: number;
}

export interface QuestionAccuracyItem {
  subject: string;
  accuracy: number;
  totalCount: number;
  correctCount: number;
}

export interface VideoPlayItem {
  videoId: number;
  videoTitle: string;
  playCount: number;
  totalDuration: number;
}

export interface SalesDataItem {
  date: string;
  orderCount: number;
  salesAmount: number;
}

export interface DashboardDataRes {
  summary: DashboardSummary;
  userFlow: UserFlowItem[];
  studyTimeDistribution: StudyTimeDistribution[];
  questionAccuracy: QuestionAccuracyItem[];
  videoPlayTop10: VideoPlayItem[];
  salesTrend: SalesDataItem[];
}

export interface ChartDataRes<T> {
  data: T;
  updateTime: string;
}

export type TimeRangeType = 'today' | 'yesterday' | 'last7days' | 'last30days' | 'custom';

export interface TimeRangeValue {
  type: TimeRangeType;
  startTime?: string;
  endTime?: string;
}
