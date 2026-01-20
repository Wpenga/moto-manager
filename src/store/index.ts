import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AdminUser } from '@/types';

interface AuthState {
  token: string | null;
  adminInfo: AdminUser | null;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  setAdminInfo: (info: AdminUser) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      adminInfo: null,
      isAuthenticated: false,
      setToken: (token) => set({ token, isAuthenticated: true }),
      setAdminInfo: (adminInfo) => set({ adminInfo }),
      logout: () => set({ token: null, adminInfo: null, isAuthenticated: false }),
    }),
    {
      name: 'admin_auth',
    }
  )
);

interface PermissionState {
  permissions: string[];
  setPermissions: (permissions: string[]) => void;
  clearPermissions: () => void;
}

export const usePermissionStore = create<PermissionState>()(
  persist(
    (set) => ({
      permissions: [],
      setPermissions: (permissions) => set({ permissions }),
      clearPermissions: () => set({ permissions: [] }),
    }),
    {
      name: 'admin_permissions',
    }
  )
);

interface GlobalState {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useGlobalStore = create<GlobalState>((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
}));
