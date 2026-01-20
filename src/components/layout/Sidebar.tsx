'use client';

import React, { useEffect, useState } from 'react';
import { Layout, Menu, theme } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  BankOutlined,
  VipOutlined,
  SettingOutlined,
  TeamOutlined,
  FileSearchOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useRouter, usePathname } from 'next/router';
import { useAuthStore, useGlobalStore } from '@/store';
import { hasPermission } from '@/utils/permission';

const { Sider } = Layout;

interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  children?: MenuItem[];
  permission?: string;
}

const menuItems: MenuItem[] = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '数据面板',
    permission: 'dashboard:view',
  },
  {
    key: '/user',
    icon: <UserOutlined />,
    label: '用户管理',
    permission: 'user:list',
  },
  {
    key: '/resource',
    icon: <FileTextOutlined />,
    label: '资源管理',
    permission: 'question:list',
    children: [
      {
        key: '/resource/question',
        icon: <FileTextOutlined />,
        label: '习题管理',
        permission: 'question:list',
      },
      {
        key: '/resource/video',
        icon: <VideoCameraOutlined />,
        label: '视频管理',
        permission: 'video:list',
      },
      {
        key: '/resource/driving-school',
        icon: <BankOutlined />,
        label: '驾校管理',
        permission: 'drivingSchool:list',
      },
    ],
  },
  {
    key: '/vip',
    icon: <VipOutlined />,
    label: 'VIP管理',
    permission: 'vipPackage:list',
    children: [
      {
        key: '/vip/package',
        icon: <SettingOutlined />,
        label: '套餐配置',
        permission: 'vipPackage:list',
      },
      {
        key: '/vip/order',
        icon: <FileSearchOutlined />,
        label: '订单管理',
        permission: 'vipOrder:list',
      },
    ],
  },
  {
    key: '/system',
    icon: <SettingOutlined />,
    label: '系统管理',
    permission: 'admin:list',
    children: [
      {
        key: '/system/admin',
        icon: <TeamOutlined />,
        label: '管理员账户',
        permission: 'admin:list',
      },
      {
        key: '/system/role',
        icon: <TeamOutlined />,
        label: '角色权限',
        permission: 'role:list',
      },
      {
        key: '/system/log',
        icon: <FileSearchOutlined />,
        label: '操作日志',
        permission: 'log:list',
      },
    ],
  },
];

const filterMenuItems = (items: MenuItem[]): MenuItem[] => {
  return items
    .filter(item => {
      if (!item.permission) return true;
      return hasPermission(item.permission);
    })
    .map(item => ({
      ...item,
      children: item.children ? filterMenuItems(item.children) : undefined,
    }));
};

const Sidebar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { sidebarCollapsed } = useGlobalStore();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const [openKeys, setOpenKeys] = useState<string[]>([]);

  useEffect(() => {
    const currentKey = pathname.split('/')[1];
    const parentKey = menuItems.find(item =>
      item.children?.some(child => pathname.startsWith(child.key))
    );
    if (parentKey) {
      setOpenKeys([parentKey.key]);
    }
  }, [pathname]);

  const filteredItems = filterMenuItems(menuItems);

  const handleMenuClick = ({ key }: { key: string }) => {
    router.push(key);
  };

  const handleOpenChange = (keys: string[]) => {
    setOpenKeys(keys);
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={sidebarCollapsed}
      width={220}
      style={{
        overflow: 'auto',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        background: colorBgContainer,
      }}
    >
      <div style={{
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '1px solid #f0f0f0',
      }}>
        <h2 style={{
          margin: 0,
          fontSize: sidebarCollapsed ? 16 : 20,
          fontWeight: 600,
          color: '#1890ff',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        }}>
          {sidebarCollapsed ? '摩托考' : '摩托车考试管理系统'}
        </h2>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[pathname]}
        openKeys={openKeys}
        onOpenChange={handleOpenChange}
        onClick={handleMenuClick}
        items={filteredItems}
        style={{ borderRight: 0, marginTop: 8 }}
      />
    </Sider>
  );
};

export default Sidebar;
