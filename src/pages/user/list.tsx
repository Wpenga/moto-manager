'use client';

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, DatePicker, Modal, Descriptions, Tabs, Row, Col, Statistic, message, Drawer } from 'antd';
import { PlusOutlined, SearchOutlined, ExportOutlined, EyeOutlined, StopOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { TableComponent } from '@/components/common/TableComponent';
import { FormComponent } from '@/components/common/FormComponent';
import { getUserList, getUserDetail, changeUserStatus } from '@/api/userApi';
import { exportUserList } from '@/api/userApi';
import { downloadFile } from '@/utils/export';
import { formatTime, formatStudyTime, formatPhone, formatPercent } from '@/utils/format';
import { UserItem, UserDetail, UserListParams } from '@/types';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;
const { Search } = Input;

const UserListPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<UserItem[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState<Partial<UserListParams>>({});
  const [detailVisible, setDetailVisible] = useState(false);
  const [detailData, setDetailData] = useState<UserDetail | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getUserList({
        pageNum: current,
        pageSize,
        ...filters,
      });
      setData(response.data.list);
      setTotal(response.data.total);
    } catch (error) {
      message.error('获取用户列表失败');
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

  const handleFilterChange = (newFilters: Record<string, any>) => {
    const processedFilters: Partial<UserListParams> = {};
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key] !== undefined && newFilters[key] !== '') {
        (processedFilters as any)[key] = newFilters[key];
      }
    });
    setFilters(processedFilters);
    setCurrent(1);
  };

  const handleSearch = (value: string) => {
    setFilters(prev => ({ ...prev, keyword: value }));
  };

  const handleViewDetail = async (userId: number) => {
    setSelectedUserId(userId);
    try {
      const response = await getUserDetail(userId);
      setDetailData(response.data);
      setDetailVisible(true);
    } catch (error) {
      message.error('获取用户详情失败');
    }
  };

  const handleChangeStatus = async (userId: number, status: 0 | 1) => {
    try {
      await changeUserStatus(userId, status);
      message.success(status === 1 ? '已启用该用户' : '已禁用该用户');
      fetchData();
    } catch (error) {
      message.error('操作失败');
    }
  };

  const handleExport = async () => {
    try {
      const response = await exportUserList({ pageNum: 1, pageSize: 1000, ...filters });
      downloadFile(response as any, `用户列表_${dayjs().format('YYYYMMDD')}.xlsx`);
    } catch (error) {
      message.error('导出失败');
    }
  };

  const columns = [
    {
      title: '用户ID',
      dataIndex: 'id',
      width: 80,
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      width: 120,
      render: (phone: string) => formatPhone(phone),
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      width: 120,
    },
    {
      title: '注册时间',
      dataIndex: 'registerTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
    {
      title: 'VIP状态',
      dataIndex: 'vipStatus',
      width: 100,
      render: (status: number) => {
        const config = {
          0: { color: 'default', text: '普通用户' },
          1: { color: 'gold', text: 'VIP用户' },
          2: { color: 'warning', text: '已过期' },
        };
        return <Tag color={config[status as keyof typeof config].color}>{config[status as keyof typeof config].text}</Tag>;
      },
    },
    {
      title: '学习时长',
      dataIndex: 'totalStudyTime',
      width: 120,
      render: (time: number) => formatStudyTime(time),
      sorter: (a: UserItem, b: UserItem) => a.totalStudyTime - b.totalStudyTime,
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginTime',
      width: 180,
      render: (time: string) => formatTime(time),
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      render: (status: number) => (
        <Tag color={status === 1 ? 'success' : 'error'}>
          {status === 1 ? '正常' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      width: 150,
      fixed: 'right',
      render: (_: any, record: UserItem) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetail(record.id)}
          >
            查看
          </Button>
          {record.status === 1 ? (
            <Button
              type="link"
              size="small"
              danger
              icon={<StopOutlined />}
              onClick={() => handleChangeStatus(record.id, 0)}
            >
              禁用
            </Button>
          ) : (
            <Button
              type="link"
              size="small"
              icon={<CheckCircleOutlined />}
              onClick={() => handleChangeStatus(record.id, 1)}
            >
              启用
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const filterItems = [
    { name: 'keyword', label: '搜索', type: 'input' as const, placeholder: '手机号/昵称' },
    {
      name: 'vipStatus',
      label: 'VIP状态',
      type: 'select' as const,
      options: [
        { label: '全部', value: undefined },
        { label: '普通用户', value: 0 },
        { label: 'VIP用户', value: 1 },
        { label: '已过期', value: 2 },
      ],
    },
    {
      name: 'dateRange',
      label: '注册时间',
      type: 'dateRange' as const,
    },
  ];

  return (
    <div>
      <div className="page-header">
        <Title level={2} style={{ margin: 0 }}>用户管理</Title>
      </div>

      <Card bordered={false}>
        <div className="filter-form">
          <Space wrap>
            <Search
              placeholder="搜索手机号/昵称"
              onSearch={handleSearch}
              style={{ width: 200 }}
              allowClear
            />
            <Select
              placeholder="VIP状态"
              allowClear
              style={{ width: 120 }}
              onChange={(value) => handleFilterChange({ vipStatus: value })}
              options={[
                { label: '普通用户', value: 0 },
                { label: 'VIP用户', value: 1 },
                { label: '已过期', value: 2 },
              ]}
            />
            <RangePicker
              onChange={(dates) => {
                if (dates) {
                  handleFilterChange({
                    startTime: dates[0]?.format('YYYY-MM-DD HH:mm:ss'),
                    endTime: dates[1]?.format('YYYY-MM-DD HH:mm:ss'),
                  });
                } else {
                  handleFilterChange({ startTime: undefined, endTime: undefined });
                }
              }}
            />
            <Button icon={<ExportOutlined />} onClick={handleExport}>
              导出
            </Button>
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
          scroll={{ x: 1200 }}
        />
      </Card>

      <Drawer
        title="用户详情"
        placement="right"
        width={720}
        onClose={() => setDetailVisible(false)}
        open={detailVisible}
      >
        {detailData && (
          <Tabs
            items={[
              {
                key: 'basic',
                label: '基本信息',
                children: (
                  <Descriptions bordered column={2}>
                    <Descriptions.Item label="用户ID">{detailData.id}</Descriptions.Item>
                    <Descriptions.Item label="手机号">{detailData.phone}</Descriptions.Item>
                    <Descriptions.Item label="昵称">{detailData.nickname}</Descriptions.Item>
                    <Descriptions.Item label="VIP状态">
                      <Tag color={detailData.vipStatus === 1 ? 'gold' : 'default'}>
                        {detailData.vipStatus === 1 ? 'VIP用户' : '普通用户'}
                      </Tag>
                    </Descriptions.Item>
                    <Descriptions.Item label="注册时间">{formatTime(detailData.registerTime)}</Descriptions.Item>
                    <Descriptions.Item label="最后登录">{formatTime(detailData.lastLoginTime)}</Descriptions.Item>
                    <Descriptions.Item label="累计学习时长">{formatStudyTime(detailData.totalStudyTime)}</Descriptions.Item>
                    <Descriptions.Item label="账户状态">
                      <Tag color={detailData.status === 1 ? 'success' : 'error'}>
                        {detailData.status === 1 ? '正常' : '禁用'}
                      </Tag>
                    </Descriptions.Item>
                  </Descriptions>
                ),
              },
              {
                key: 'behavior',
                label: '学习行为',
                children: (
                  <Row gutter={[16, 16]}>
                    <Col span={8}>
                      <Card size="small">
                        <Statistic title="刷题总数" value={detailData.userBehavior?.length || 0} />
                      </Card>
                    </Col>
                    <Col span={8}>
                      <Card size="small">
                        <Statistic title="视频观看" value={detailData.userBehavior?.filter(b => b.behaviorType === 'video').length || 0} />
                      </Card>
                    </Col>
                    <Col span={8}>
                      <Card size="small">
                        <Statistic title="驾校查看" value={detailData.userBehavior?.filter(b => b.behaviorType === 'drivingSchool').length || 0} />
                      </Card>
                    </Col>
                  </Row>
                ),
              },
            ]}
          />
        )}
      </Drawer>
    </div>
  );
};

import { Typography } from 'antd';
const { Title } = Typography;

export default UserListPage;
