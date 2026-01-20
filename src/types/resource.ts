export type QuestionType = 1 | 2 | 3 | 4;
export type SubjectType = 1 | 2;
export type DifficultyLevel = 1 | 2 | 3;
export type QuestionStatus = 0 | 1;

export const QUESTION_TYPE_MAP = {
  1: '单选题',
  2: '多选题',
  3: '判断题',
  4: '简答题',
} as const;

export const SUBJECT_TYPE_MAP = {
  1: '科目一',
  2: '科目四',
} as const;

export const DIFFICULTY_MAP = {
  1: '简单',
  2: '中等',
  3: '困难',
} as const;

export interface QuestionItem {
  id: number;
  title: string;
  questionType: QuestionType;
  subject: SubjectType;
  options?: QuestionOption[];
  answer: string | string[];
  analysis?: string;
  difficulty: DifficultyLevel;
  tag?: string;
  status: QuestionStatus;
  createTime: string;
  updateTime?: string;
}

export interface QuestionOption {
  key: string;
  value: string;
}

export interface QuestionListParams {
  pageNum: number;
  pageSize: number;
  subject?: SubjectType;
  questionType?: QuestionType;
  difficulty?: DifficultyLevel;
  tag?: string;
  status?: QuestionStatus;
  keyword?: string;
}

export interface QuestionListRes {
  list: QuestionItem[];
  total: number;
}

export interface QuestionFormData {
  title: string;
  questionType: QuestionType;
  subject: SubjectType;
  options?: QuestionOption[];
  answer: string | string[];
  analysis?: string;
  difficulty: DifficultyLevel;
  tag?: string;
  status: QuestionStatus;
}

export interface TestPaper {
  id: number;
  title: string;
  questionIds: number[];
  totalScore: number;
  duration: number;
  type: 'fixed' | 'random';
  status: QuestionStatus;
  createTime: string;
}

export interface VideoItem {
  id: number;
  title: string;
  subject: SubjectType;
  coverUrl?: string;
  videoUrl: string;
  duration: number;
  isFree: 0 | 1;
  description?: string;
  status: QuestionStatus;
  sort: number;
  createTime: string;
}

export interface VideoListParams {
  pageNum: number;
  pageSize: number;
  subject?: SubjectType;
  isFree?: 0 | 1;
  status?: QuestionStatus;
  keyword?: string;
}

export interface VideoListRes {
  list: VideoItem[];
  total: number;
}

export interface VideoFormData {
  title: string;
  subject: SubjectType;
  coverUrl?: string;
  videoUrl: string;
  duration: number;
  isFree: 0 | 1;
  description?: string;
  status: QuestionStatus;
  sort: number;
}

export interface DrivingSchoolItem {
  id: number;
  name: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  price?: number;
  coachInfo?: string;
  avatarUrls?: string[];
  isRecommend: 0 | 1;
  rating?: number;
  status: QuestionStatus;
  createTime: string;
}

export interface DrivingSchoolListParams {
  pageNum: number;
  pageSize: number;
  city?: string;
  district?: string;
  keyword?: string;
  isRecommend?: 0 | 1;
  status?: QuestionStatus;
}

export interface DrivingSchoolListRes {
  list: DrivingSchoolItem[];
  total: number;
}

export interface DrivingSchoolFormData {
  name: string;
  city: string;
  district: string;
  address: string;
  phone: string;
  price?: number;
  coachInfo?: string;
  avatarUrls?: string[];
  isRecommend: 0 | 1;
  status: QuestionStatus;
}
