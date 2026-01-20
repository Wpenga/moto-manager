'use client';

import React from 'react';
import { Card, Descriptions, Tabs, Table, Tag, Row, Col, Statistic } from 'antd';
import { UserOutlined, FileTextOutlined, VideoCameraOutlined, BankOutlined } from '@ant-design/icons';
import MainLayout from '@/components/layout/MainLayout';
import { formatTime, formatStudyTime, formatPhone } from '@/utils/format';
import { UserDetail } from '@/types';

interface UserDetailPageProps {
  userDetail: UserDetail | null;
}

const UserDetailPage: React.FC = () => {
  return (
    <div>
      <div className="page-header">
        <h2>用户详情</h2>
      </div>

      <Card bordered={false}>
        <Tabs
          items={[
            {
              key: 'basic',
              label: '基本信息',
              children: (
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="用户ID">{1}</Descriptions.Item>
                  <Descriptions.Item label="手机号">138****1234</Descriptions.Item>
                  <Descriptions.Item label="昵称">测试用户</Descriptions.Item>
                  <Descriptions.Item label="VIP状态">
                    <Tag color="gold">VIP用户</Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="注册时间">2024-01-01 12:00:00</Descriptions.Item>
                  <Descriptions.Item label="最后登录">2024-01-19 10:30:00</Descriptions.Item>
                  <Descriptions.Item label="累计学习时长">120小时30分钟</Descriptions.Item>
                  <Descriptions.Item label="账户状态">
                    <Tag color="success">正常</Tag>
                  </Descriptions.Item>
                </Descriptions>
              ),
            },
            {
              key: 'question',
              label: '刷题记录',
              children: (
                <Row gutter={[16, 16]}>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="刷题总数" value={1560} prefix={<FileTextOutlined />} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="正确率" value={85.6} suffix="%" />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="科目一题数" value={890} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="科目四题数" value={670} />
                    </Card>
                  </Col>
                </Row>
              ),
            },
            {
              key: 'video',
              label: '视频观看',
              children: (
                <Row gutter={[16, 16]}>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="观看视频数" value={45} prefix={<VideoCameraOutlined />} />
                    </Card>
                  </Col>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="累计观看时长" value={32.5} suffix="小时" />
                    </Card>
                  </Col>
                </Row>
              ),
            },
            {
              key: 'school',
              label: '驾校查看',
              children: (
                <Row gutter={[16, 16]}>
                  <Col span={6}>
                    <Card size="small">
                      <Statistic title="查看驾校数" value={23} prefix={<BankOutlined />} />
                    </Card>
                  </Col>
                </Row>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default UserDetailPage;
