'use client';

import React, { useEffect, useState } from 'react';
import { Layout, theme } from 'antd';
import { useRouter } from 'next/router';
import Sidebar from './Sidebar';
import HeaderComponent from './Header';
import { useAuthStore, useGlobalStore } from '@/store';
import { getToken } from '@/utils/auth';

const { Content } = Layout;

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const router = useRouter();
  const { sidebarCollapsed } = useGlobalStore();
  const { isAuthenticated, setToken, setAdminInfo } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  useEffect(() => {
    setMounted(true);
    const token = getToken();
    if (token && !isAuthenticated) {
      setToken(token);
      const adminInfoStr = localStorage.getItem('admin_info');
      if (adminInfoStr) {
        try {
          const adminInfo = JSON.parse(adminInfoStr);
          setAdminInfo(adminInfo);
        } catch (e) {
          console.error('解析管理员信息失败', e);
        }
      }
    }
  }, [isAuthenticated, setToken, setAdminInfo]);

  if (!mounted) {
    return null;
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar />
      <Layout style={{ marginLeft: sidebarCollapsed ? 80 : 220, transition: 'margin-left 0.2s' }}>
        <HeaderComponent />
        <Content style={{
          margin: 24,
          padding: 24,
          minHeight: 280,
          background: colorBgContainer,
          borderRadius: borderRadiusLG,
        }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
