'use client';

import React from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import Link from 'next/link';

const { Title } = Typography;

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const router = useRouter();

  const onFinish = async (values: any) => {
    try {
      const response = await api.post('/auth/login', values);
      const { access_token } = response.data;
      
      // Set token for subsequent requests
      api.defaults.headers.Authorization = `Bearer ${access_token}`;

      // Request profile to get role and other data
      const userProfileResponse = await api.get('/users/profile');
      
      login(access_token, userProfileResponse.data);

      message.success('Вход выполнен успешно!');

      if (userProfileResponse.data.role === 'ADMIN') {
        router.push('/admin/dashboard');
      } else {
        router.push('/');
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      const errorMessage = error.response?.data?.message || 'Ошибка входа. Пожалуйста, попробуйте снова.';
      message.error(errorMessage);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <Card style={{ width: 400 }}>
        <Title level={2} style={{ textAlign: 'center' }}>Вход</Title>
        <Form
          name="normal_login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: 'Пожалуйста, введите имя пользователя!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Имя пользователя" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Пожалуйста, введите пароль!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Пароль" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              Войти
            </Button>
            Или <Link href="/register">зарегистрируйтесь сейчас!</Link>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;