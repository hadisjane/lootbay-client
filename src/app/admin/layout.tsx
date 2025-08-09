'use client';

import React from 'react';
import { Layout, Menu } from 'antd';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DashboardOutlined, ShoppingCartOutlined, UserOutlined, BoxPlotOutlined } from '@ant-design/icons';
import withAdminAuth from '@/components/withAdminAuth';
import styles from './AdminLayout.module.css';

const { Sider, Content } = Layout;

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();

  return (
    <Layout className={styles.adminLayout}>
      <Sider width={200} className={styles.sider}>
        <Menu
          mode="inline"
          selectedKeys={[pathname]}
          className={styles.menu}
        >
          <Menu.Item key="/admin/dashboard" icon={<DashboardOutlined />}>
            <Link href="/admin/dashboard">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="/admin/products" icon={<BoxPlotOutlined />}>
            <Link href="/admin/products">Товары</Link>
          </Menu.Item>
          <Menu.Item key="/admin/orders" icon={<ShoppingCartOutlined />}>
            <Link href="/admin/orders">Заказы</Link>
          </Menu.Item>
          <Menu.Item key="/admin/users" icon={<UserOutlined />}>
            <Link href="/admin/users">Пользователи</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout className={styles.contentLayout}>
        <Content className={styles.content}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default withAdminAuth(AdminLayout);