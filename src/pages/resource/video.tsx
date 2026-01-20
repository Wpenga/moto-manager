'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, Modal, Form, message, Upload, Drawer, Popconfirm, Switch } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, EyeOutlined, UploadOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { FormComponent } from '@/components/common/FormComponent';
import { getVideoList, addVideo, editVideo, deleteVideo, batchUpdateVideoStatus } from '@/api/resourceApi';
import { formatTime } from '@/utils/format';
import { VideoItem, VideoFormData, VideoListParams, SUBJECT_TYPE_MAP } from '@/types';

const { Search } = Input;

const VideoPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<VideoItem[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<Partial<VideoListParams>>({});
  const [modalVisible, setModalVisible] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoItem | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getVideoList({
        pageNum: current,
        pageSize,
        ...filters,
      });
      setData(response.data.list);
      setTotal(response.data.total);
    } catch (error) {
      message.error('获取视频列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [current, pageSize, filters]);

  const handleTableChange = (pagination: any) => {
    setCurrent(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleSearch = (value: string) => {
    setFilters(prev => ({ ...prev, keyword: value }));
  };

  const handleFilterChange = (newFilters: Record<string, any>) => {
    const processedFilters: Partial<VideoListParams> = {};
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key] !== undefined && newFilters[key] !== '') {
        (processedFilters as any)[key] = newFilters[key];
      }
    });
    setFilters(processedFilters);
    setCurrent(1);
  };

  const handleAdd = () => {
    setEditingVideo(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: VideoItem) => {
    setEditingVideo(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleView = (record: VideoItem) => {
    setEditingVideo(record);
    setDrawerVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteVideo(id);
      message.success('删除成功');
      fetchData();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleStatusChange = async (id: number, status: 0 | 1) => {
    try {
      await batchUpdateVideoStatus([id], status);
      message.success(status === 1 ? '已启用' : '已禁用');
      fetchData();
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const formData: VideoFormData = {
        ...values,
        duration: values.duration || 0,
        sort: values.sort || 0,
      };

      if (editingVideo) {
        await editVideo(editingVideo.id, formData);
        message.success('修改成功');
      } else {
        await addVideo(formData);
        message.success('添加成功');
      }
      setModalVisible(false);
      fetchData();
    } catch (error) {
      message.error('保存失败');
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
    },
    {
      title: '封面',
      dataIndex: 'coverUrl',
      width: 100,
      render: (url: string) => url ? <img src={url} alt="封面" style={{ width: 60, height: 40, objectFit: 'cover', borderRadius: 4 }} /> : '-',
    },
    {
      title: '标题',
      dataIndex: 'title',
      ellipsis: true,
      width: 200,
    },
    {
      title: '科目',
      dataIndex: 'subject',
      width: 100,
      render: (subject: number) => <Tag color="blue">{SUBJECT_TYPE_MAP[subject as keyof typeof SUBJECT_TYPE_MAP]}</Tag>,
    },
    {
      title: '时长',
      dataIndex: 'duration',
      width: 80,
      render: (duration: number) => `${Math.floor(duration / 60)}:${(duration % 60).toString().padStart(2, '0')}`,
    },
    {
      title: '是否免费',
      dataIndex: 'isFree',
      width: 100,
      render: (isFree: number) => <Tag color={isFree === 1 ? 'green' : 'gold'}>{isFree === 1 ? '免费' : 'VIP专享'}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: number) => <Tag color={status === 1 ? 'success' : 'error'}>{status === 1 ? '启用' : '禁用'}</Tag>,
    },
    {
      title: '排序',
      dataIndex: 'sort',
      width: 80,
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
    {
      title: '操作',
      width: 180,
      fixed: 'right',
      render: (_: any, record: VideoItem) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>查看</Button>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>编辑</Button>
          <Switch
            size="small"
            checked={record.status === 1}
            onChange={(checked) => handleStatusChange(record.id, checked ? 1 : 0)}
          />
          <Popconfirm title="确定删除？" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>删除</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const formItems = [
    { name: 'title', label: '视频标题', type: 'input' as const, required: true },
    {
      name: 'subject',
      label: '所属科目',
      type: 'select' as const,
      required: true,
      options: Object.entries(SUBJECT_TYPE_MAP).map(([value, label]) => ({ value: Number(value), label })),
    },
    { name: 'coverUrl', label: '封面图片', type: 'input' as const, placeholder: '图片URL或上传' },
    { name: 'videoUrl', label: '视频地址', type: 'input' as const, required: true, placeholder: '视频URL或上传' },
    { name: 'duration', label: '时长(秒)', type: 'inputNumber' as const, min: 0 },
    { name: 'description', label: '视频简介', type: 'textarea' as const, rows: 3 },
    {
      name: 'isFree',
      label: '是否免费',
      type: 'select' as const,
      required: true,
      options: [
        { value: 1, label: '免费' },
        { value: 0, label: 'VIP专享' },
      ],
    },
    {
      name: 'status',
      label: '状态',
      type: 'select' as const,
      required: true,
      options: [
        { value: 1, label: '启用' },
        { value: 0, label: '禁用' },
      ],
    },
    { name: 'sort', label: '排序', type: 'inputNumber' as const, min: 0 },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>视频管理</h2>
      </div>

      <Card bordered={false}>
        <div className="filter-form">
          <Space wrap>
            <Search placeholder="搜索视频标题" onSearch={handleSearch} style={{ width: 200 }} allowClear />
            <Select
              placeholder="科目"
              allowClear
              style={{ width: 100 }}
              onChange={(value) => handleFilterChange({ subject: value })}
              options={Object.entries(SUBJECT_TYPE_MAP).map(([value, label]) => ({ value: Number(value), label }))}
            />
            <Select
              placeholder="是否免费"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => handleFilterChange({ isFree: value })}
              options={[
                { value: 1, label: '免费' },
                { value: 0, label: 'VIP专享' },
              ]}
            />
          </Space>
        </div>

        <div style={{ marginBottom: 16 }}>
          <Space>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>添加视频</Button>
            <Button onClick={() => handleStatusChange(0)} disabled={selectedRowKeys.length === 0}>批量禁用</Button>
            <Button onClick={() => handleStatusChange(1)} disabled={selectedRowKeys.length === 0}>批量启用</Button>
          </Space>
        </div>

        <TableComponent
          loading={loading}
          dataSource={data}
          columns={columns}
          pageSize={pageSize}
          total={total}
          current={current}
          onPageChange={handleTableChange}
          rowKey="id"
          scroll={{ x: 1400 }}
          showSelection
          selectedRowKeys={selectedRowKeys}
          onSelectionChange={(keys) => setSelectedRowKeys(keys)}
        />
      </Card>

      <Modal
        title={editingVideo ? '编辑视频' : '添加视频'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={600}
      >
        <FormComponent form={form} items={formItems} onFinish={handleSubmit} />
      </Modal>

      <Drawer
        title="视频详情"
        placement="right"
        width={600}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
      >
        {editingVideo && (
          <div>
            {editingVideo.coverUrl && <img src={editingVideo.coverUrl} alt="封面" style={{ width: '100%', borderRadius: 8, marginBottom: 16 }} />}
            <p><strong>标题：</strong>{editingVideo.title}</p>
            <p><strong>科目：</strong>{SUBJECT_TYPE_MAP[editingVideo.subject as keyof typeof SUBJECT_TYPE_MAP]}</p>
            <p><strong>时长：</strong>{Math.floor(editingVideo.duration / 60)}分{(editingVideo.duration % 60)}秒</p>
            <p><strong>是否免费：</strong>{editingVideo.isFree === 1 ? '免费' : 'VIP专享'}</p>
            <p><strong>简介：</strong>{editingVideo.description || '-'}</p>
            <p><strong>状态：</strong>{editingVideo.status === 1 ? '启用' : '禁用'}</p>
            <p><strong>创建时间：</strong>{formatTime(editingVideo.createTime)}</p>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default VideoPage;
