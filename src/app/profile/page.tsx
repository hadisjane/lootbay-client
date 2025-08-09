'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, Descriptions, Spin, Typography, Alert, Button, Space } from 'antd';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const { Title } = Typography;

const ProfilePage: React.FC = () => {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;
  }

  if (!user) {
    // This check is needed in case the user somehow got to the page without authorization
    // Ideally, we should add an HOC for route protection
    router.push('/login'); 
    return null;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Title level={2}>Профиль пользователя</Title>
      <Card>
        <Descriptions bordered column={1}>
          <Descriptions.Item label="ID пользователя">{user.id}</Descriptions.Item>
          <Descriptions.Item label="Имя пользователя">{user.username}</Descriptions.Item>
          <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
          <Descriptions.Item label="Роль">{user.role}</Descriptions.Item>
          <Descriptions.Item label="Баланс">{user.balance.toFixed(2)} руб.</Descriptions.Item>
        </Descriptions>
        <Space style={{ marginTop: '1rem' }}>
            <Link href="/profile/orders" passHref>
              <Button type="primary">
                Мои заказы
              </Button>
            </Link>
            <Link href="/profile/wallet" passHref>
              <Button>
                Пополнить баланс
              </Button>
            </Link>
        </Space>
      </Card>
    </div>
  );
};

export default ProfilePage;