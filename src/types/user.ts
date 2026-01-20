export interface UserItem {
  id: number;
  phone: string;
  nickname: string;
  avatar?: string;
  registerTime: string;
  totalStudyTime: number;
  vipStatus: 0 | 1 | 2;
  vipExpireTime?: string;
  lastLoginTime: string;
  status: 0 | 1;
}

export interface UserListParams {
  pageNum: number;
  pageSize: number;
  keyword?: string;
  vipStatus?: 0 | 1 | 2;
  startTime?: string;
  endTime?: string;
  minStudyTime?: number;
  maxStudyTime?: number;
}

export interface UserListRes {
  list: UserItem[];
  total: number;
  pageNum: number;
  pageSize: number;
}

export interface UserDetail extends UserItem {
  userBehavior: UserBehavior[];
}

export interface UserBehavior {
  id: number;
  userId: number;
  behaviorType: 'question' | 'video' | 'drivingSchool';
  targetId: number;
  targetName: string;
  duration: number;
  createTime: string;
}

export interface UserQuestionRecord {
  totalCount: number;
  correctCount: number;
  accuracy: number;
  subject1Count: number;
  subject4Count: number;
}

export interface UserVideoRecord {
  totalWatchTime: number;
  videoCount: number;
  watchedVideos: VideoWatchRecord[];
}

export interface VideoWatchRecord {
  videoId: number;
  videoTitle: string;
  watchTime: number;
  watchProgress: number;
}

export interface UserDrivingSchoolRecord {
  viewCount: number;
  viewedSchools: SchoolViewRecord[];
}

export interface SchoolViewRecord {
  schoolId: number;
  schoolName: string;
  viewTime: string;
}
