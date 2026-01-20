'use client';

import React from 'react';
import { Layout, Dropdown, Avatar, Menu, Badge, Space, Button, theme } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useAuthStore, useGlobalStore } from '@/store';

const { Header } = Layout;

const HeaderComponent: React.FC = () => {
  const router = useRouter();
  const { sidebarCollapsed, toggleSidebar } = useGlobalStore();
  const { adminInfo, logout } = useAuthStore();
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人中心',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'help',
      icon: <QuestionCircleOutlined />,
      label: '帮助文档',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
    },
  ];

  const handleUserMenuClick = ({ key }: { key: string }) => {
    if (key === 'logout') {
      logout();
    } else if (key === 'profile') {
      router.push('/system/profile');
    }
  };

  const notifications = [
    { id: 1, title: '新用户注册', content: '今日新增用户 128 人', time: '10分钟前', read: false },
    { id: 2, title: 'VIP订单', content: '收到新的VIP订单 #20240119001', time: '30分钟前', read: false },
    { id: 3, title: '系统通知', content: '系统将于今晚 2:00 进行维护', time: '1小时前', read: true },
  ];

  const notificationItems = notifications.map((item, index) => ({
    key: index.toString(),
    label: (
      <div style={{
        padding: '8px 0',
        borderBottom: index < notifications.length - 1 ? '1px solid #f0f0f0' : 'none',
      }}>
        <div style={{ fontWeight: 500, marginBottom: 4 }}>{item.title}</div>
        <div style={{ fontSize: 12, color: '#999' }}>{item.content}</div>
        <div style={{ fontSize: 12, color: '#bbb', marginTop: 4 }}>{item.time}</div>
      </div>
    ),
  }));

  return (
    <Header style={{
      padding: '0 24px',
      background: colorBgContainer,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      marginLeft: sidebarCollapsed ? 80 : 220,
      transition: 'margin-left 0.2s',
      borderBottom: '1px solid #f0f0f0',
    }}>
      <Space>
        <Button
          type="text"
          icon={sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={toggleSidebar}
          style={{ fontSize: 16 }}
        />
      </Space>

      <Space size="middle">
        <Dropdown menu={{ items: notificationItems }} placement="bottomRight" trigger={['click']}>
          <Badge count={notifications.filter(n => !n.read).length} size="small">
            <Button type="text" icon={<BellOutlined style={{ fontSize: 18 }} />} />
          </Badge>
        </Dropdown>

        <Dropdown
          menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
          placement="bottomRight"
          trigger={['click']}
        >
          <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Avatar
              style={{ backgroundColor: '#1890ff' }}
              icon={<UserOutlined />}
            />
            <span style={{ fontWeight: 500 }}>
              {adminInfo?.nickname || adminInfo?.username || '管理员'}
            </span>
          </div>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default HeaderComponent;
