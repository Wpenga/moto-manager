import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuthStore } from '@/store';
import { hasPermission } from '@/utils/permission';

export const useAuth = () => {
  const { token, isAuthenticated, adminInfo, setToken, setAdminInfo, logout } = useAuthStore();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (!token && router.pathname !== '/login') {
        router.replace('/login');
      } else if (token && router.pathname === '/login') {
        router.replace('/dashboard');
      }
      setLoading(false);
    };
    checkAuth();
  }, [token, router]);

  const login = async (username: string, password: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (data.code === 200) {
        setToken(data.data.token);
        setAdminInfo(data.data.adminInfo);
        router.replace('/dashboard');
        return { success: true };
      }
      return { success: false, msg: data.msg };
    } catch (error) {
      return { success: false, msg: '登录失败' };
    }
  };

  const doLogout = () => {
    logout();
    router.replace('/login');
  };

  return {
    token,
    isAuthenticated,
    adminInfo,
    loading,
    login,
    logout: doLogout,
  };
};

export const usePermission = (permission: string) => {
  const [hasPermissionFlag, setHasPermissionFlag] = useState(false);

  useEffect(() => {
    setHasPermissionFlag(hasPermission(permission));
  }, [permission]);

  return hasPermissionFlag;
};

export const usePermissions = (permissions: string[]) => {
  const [hasAny, setHasAny] = useState(false);

  useEffect(() => {
    setHasAny(permissions.some(p => hasPermission(p)));
  }, [permissions]);

  return hasAny;
};
