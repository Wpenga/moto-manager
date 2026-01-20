'use client';

import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Statistic, Select, DatePicker, Space, Typography, Table, Tag, List, Avatar } from 'antd';
import {
  UserOutlined,
  VipOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  BankOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  DollarOutlined,
  ShoppingCartOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { ChartComponent, createLineChartOption, createBarChartOption, createPieChartOption } from '@/components/common/ChartComponent';
import { getDashboardData } from '@/api/dashboardApi';
import { formatMoney, formatPercent } from '@/utils/format';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

interface DashboardData {
  summary: {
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
  };
  userFlow: { date: string; uv: number; pv: number; newUser: number }[];
  studyTimeDistribution: { range: string; count: number; percentage: number }[];
  questionAccuracy: { subject: string; accuracy: number; totalCount: number; correctCount: number }[];
  videoPlayTop10: { videoId: number; videoTitle: string; playCount: number; totalDuration: number }[];
  salesTrend: { date: string; orderCount: number; salesAmount: number }[];
}

const DashboardPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);
  const [timeRange, setTimeRange] = useState('last7days');

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getDashboardData(timeRange as any);
      setData(response.data);
    } catch (error) {
      console.error('获取数据失败', error);
    } finally {
      setLoading(false);
    }
  };

  const userFlowChartOption = createLineChartOption(
    {
      xAxis: data?.userFlow.map(item => item.date) || [],
      series: [
        { name: '访问量(UV)', data: data?.userFlow.map(item => item.uv) || [] },
        { name: '浏览量(PV)', data: data?.userFlow.map(item => item.pv) || [] },
        { name: '新增用户', data: data?.userFlow.map(item => item.newUser) || [] },
      ],
    },
    '用户流量趋势',
    ''
  );

  const salesChartOption = createLineChartOption(
    {
      xAxis: data?.salesTrend.map(item => item.date) || [],
      series: [
        { name: '销售额', data: data?.salesTrend.map(item => item.salesAmount) || [] },
        { name: '订单数', data: data?.salesTrend.map(item => item.orderCount) || [] },
      ],
    },
    '销售趋势',
    ''
  );

  const studyTimeChartOption = createBarChartOption(
    {
      xAxis: data?.studyTimeDistribution.map(item => item.range) || [],
      series: [
        {
          name: '用户数',
          data: data?.studyTimeDistribution.map(item => item.count) || [],
          color: '#1890ff',
        },
      ],
    },
    '用户学习时长分布',
    '用户数'
  );

  const accuracyChartOption = createPieChartOption(
    data?.questionAccuracy.map(item => ({
      name: item.subject,
      value: item.correctCount,
    })) || [],
    '习题正确率统计'
  );

  const statCards = [
    {
      title: '累计用户',
      value: data?.summary.userTotal || 0,
      icon: <UserOutlined />,
      color: '#1890ff',
      trend: '+12.5%',
      trendUp: true,
    },
    {
      title: 'VIP用户',
      value: data?.summary.vipTotal || 0,
      icon: <VipOutlined />,
      color: '#722ed1',
      trend: '+8.3%',
      trendUp: true,
    },
    {
      title: '习题总数',
      value: data?.summary.questionTotal || 0,
      icon: <FileTextOutlined />,
      color: '#52c41a',
      trend: '+156',
      trendUp: true,
    },
    {
      title: '视频总数',
      value: data?.summary.videoTotal || 0,
      icon: <VideoCameraOutlined />,
      color: '#fa8c16',
      trend: '+23',
      trendUp: true,
    },
    {
      title: '合作驾校',
      value: data?.summary.drivingSchoolTotal || 0,
      icon: <BankOutlined />,
      color: '#eb2f96',
      trend: '+5',
      trendUp: true,
    },
  ];

  const operationCards = [
    {
      title: '今日新增用户',
      value: data?.summary.todayNewUser || 0,
      icon: <UserOutlined />,
      color: '#1890ff',
    },
    {
      title: '今日VIP订单',
      value: data?.summary.todayVipOrder || 0,
      icon: <ShoppingCartOutlined />,
      color: '#52c41a',
    },
    {
      title: '今日销售额',
      value: formatMoney(data?.summary.todaySales || 0),
      icon: <DollarOutlined />,
      color: '#722ed1',
    },
    {
      title: 'VIP占比',
      value: formatPercent(data?.summary.vipRate || 0),
      icon: <VipOutlined />,
      color: '#fa8c16',
    },
    {
      title: '付费转化率',
      value: formatPercent(data?.summary.payConversionRate || 0),
      icon: <EyeOutlined />,
      color: '#eb2f96',
    },
  ];

  const videoColumns = [
    {
      title: '排名',
      width: 80,
      render: (_, __, index) => index + 1,
    },
    {
      title: '视频标题',
      dataIndex: 'videoTitle',
      ellipsis: true,
    },
    {
      title: '播放量',
      dataIndex: 'playCount',
      sorter: (a: any, b: any) => a.playCount - b.playCount,
    },
  ];

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={2} style={{ margin: 0 }}>数据概览</Title>
        <Space>
          <Select
            value={timeRange}
            onChange={setTimeRange}
            style={{ width: 150 }}
            options={[
              { value: 'today', label: '今日' },
              { value: 'yesterday', label: '昨日' },
              { value: 'last7days', label: '近7天' },
              { value: 'last30days', label: '近30天' },
            ]}
          />
        </Space>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {statCards.map((card, index) => (
          <Col xs={24} sm={12} md={8} lg={4} key={index}>
            <Card className="stat-card" bordered={false}>
              <Statistic
                title={card.title}
                value={card.value}
                prefix={<span style={{ color: card.color }}>{card.icon}</span>}
                valueStyle={{ color: card.color, fontWeight: 600 }}
              />
              <div className={`stat-trend ${card.trendUp ? 'up' : 'down'}`}>
                {card.trendUp ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {card.trend}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {operationCards.map((card, index) => (
          <Col xs={24} sm={12} md={8} lg={4} key={index}>
            <Card bordered={false} style={{ background: card.color, borderRadius: 8 }}>
              <div style={{ color: '#fff', textAlign: 'center' }}>
                <div style={{ fontSize: 14, marginBottom: 4 }}>{card.title}</div>
                <div style={{ fontSize: 24, fontWeight: 600 }}>{card.value}</div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="用户流量趋势" bordered={false}>
            <ChartComponent option={userFlowChartOption} loading={loading} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="销售趋势" bordered={false}>
            <ChartComponent option={salesChartOption} loading={loading} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={12}>
          <Card title="用户学习时长分布" bordered={false}>
            <ChartComponent option={studyTimeChartOption} loading={loading} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="习题正确率统计" bordered={false}>
            <ChartComponent option={accuracyChartOption} loading={loading} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={16}>
          <Card title="视频播放量 Top10" bordered={false}>
            <Table
              loading={loading}
              dataSource={data?.videoPlayTop10 || []}
              columns={videoColumns}
              pagination={false}
              rowKey="videoId"
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="科目习题统计" bordered={false}>
            <List
              loading={loading}
              dataSource={data?.questionAccuracy || []}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar style={{ backgroundColor: '#1890ff' }}>{item.subject}</Avatar>}
                    title={item.subject}
                    description={`正确率: ${(item.accuracy * 100).toFixed(1)}%`}
                  />
                  <Tag color="blue">{item.totalCount} 题</Tag>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
