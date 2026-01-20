import { request } from './index';
import { QuestionListParams, QuestionListRes, QuestionFormData, VideoListParams, VideoListRes, VideoFormData, DrivingSchoolListParams, DrivingSchoolListRes, DrivingSchoolFormData } from '@/types';

export const getQuestionList = (params: QuestionListParams) => {
  return request<{ data: QuestionListRes }>({
    url: '/question/list',
    method: 'get',
    params,
  });
};

export const getQuestionDetail = (id: number) => {
  return request<{ data: any }>({
    url: `/question/detail/${id}`,
    method: 'get',
  });
};

export const addQuestion = (data: QuestionFormData) => {
  return request({
    url: '/question/add',
    method: 'post',
    data,
  });
};

export const editQuestion = (id: number, data: QuestionFormData) => {
  return request({
    url: `/question/edit/${id}`,
    method: 'post',
    data,
  });
};

export const deleteQuestion = (id: number) => {
  return request({
    url: `/question/delete/${id}`,
    method: 'post',
  });
};

export const batchDeleteQuestion = (ids: number[]) => {
  return request({
    url: '/question/batch-delete',
    method: 'post',
    data: { ids },
  });
};

export const batchUpdateQuestionStatus = (ids: number[], status: 0 | 1) => {
  return request({
    url: '/question/batch-status',
    method: 'post',
    data: { ids, status },
  });
};

export const importQuestion = (formData: FormData) => {
  return request({
    url: '/question/import',
    method: 'post',
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const exportQuestion = (params: Partial<QuestionListParams>) => {
  return request({
    url: '/question/export',
    method: 'get',
    params,
    responseType: 'blob',
  });
};

export const getVideoList = (params: VideoListParams) => {
  return request<{ data: VideoListRes }>({
    url: '/video/list',
    method: 'get',
    params,
  });
};

export const getVideoDetail = (id: number) => {
  return request<{ data: any }>({
    url: `/video/detail/${id}`,
    method: 'get',
  });
};

export const addVideo = (data: VideoFormData) => {
  return request({
    url: '/video/add',
    method: 'post',
    data,
  });
};

export const editVideo = (id: number, data: VideoFormData) => {
  return request({
    url: `/video/edit/${id}`,
    method: 'post',
    data,
  });
};

export const deleteVideo = (id: number) => {
  return request({
    url: `/video/delete/${id}`,
    method: 'post',
  });
};

export const batchDeleteVideo = (ids: number[]) => {
  return request({
    url: '/video/batch-delete',
    method: 'post',
    data: { ids },
  });
};

export const batchUpdateVideoStatus = (ids: number[], status: 0 | 1) => {
  return request({
    url: '/video/batch-status',
    method: 'post',
    data: { ids, status },
  });
};

export const updateVideoSort = (videoSorts: { id: number; sort: number }[]) => {
  return request({
    url: '/video/sort',
    method: 'post',
    data: { videoSorts },
  });
};

export const getDrivingSchoolList = (params: DrivingSchoolListParams) => {
  return request<{ data: DrivingSchoolListRes }>({
    url: '/driving-school/list',
    method: 'get',
    params,
  });
};

export const getDrivingSchoolDetail = (id: number) => {
  return request<{ data: any }>({
    url: `/driving-school/detail/${id}`,
    method: 'get',
  });
};

export const addDrivingSchool = (data: DrivingSchoolFormData) => {
  return request({
    url: '/driving-school/add',
    method: 'post',
    data,
  });
};

export const editDrivingSchool = (id: number, data: DrivingSchoolFormData) => {
  return request({
    url: `/driving-school/edit/${id}`,
    method: 'post',
    data,
  });
};

export const deleteDrivingSchool = (id: number) => {
  return request({
    url: `/driving-school/delete/${id}`,
    method: 'post',
  });
};

export const batchDeleteDrivingSchool = (ids: number[]) => {
  return request({
    url: '/driving-school/batch-delete',
    method: 'post',
    data: { ids },
  });
};

export const batchUpdateDrivingSchoolStatus = (ids: number[], status: 0 | 1) => {
  return request({
    url: '/driving-school/batch-status',
    method: 'post',
    data: { ids, status },
  });
};

export const getCityList = () => {
  return request<{ data: string[] }>({
    url: '/driving-school/cities',
    method: 'get',
  });
};
