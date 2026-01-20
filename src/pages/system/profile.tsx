import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import MainLayout from '@/components/layout/MainLayout';
import { getAdminInfo } from '@/api/authApi';

export default function ProfilePage() {
  const router = useRouter();
  const [adminInfo, setAdminInfo] = useState<any>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('admin_token');
      if (!token) {
        router.push('/login');
        return;
      }

      try {
        const response = await getAdminInfo();
        setAdminInfo(response.data);
      } catch (error) {
        router.push('/login');
      }
    };

    checkAuth();
  }, [router]);

  if (!adminInfo) {
    return null;
  }

  return (
    <div>
      <h1>个人中心</h1>
      <p>欢迎, {adminInfo.username}</p>
    </div>
  );
}

ProfilePage.getLayout = function getLayout(page: React.ReactElement) {
  return <MainLayout>{page}</MainLayout>;
};
