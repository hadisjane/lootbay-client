'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { Tooltip, Button, Space, Avatar, Badge, Spin } from 'antd';
import { UserOutlined, ShoppingCartOutlined, CrownOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import styles from './Header.module.css';
import Image from 'next/image';

const Header: React.FC = () => {
  const { user, logout, isLoading } = useAuth();
  const { itemCount } = useCart();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className={styles.header}>
      <div className={styles.logoWrapper}>
        <Link href="/" className={styles.logo}>
          LootBay
        </Link>
        <div className={styles.logoContainer}>
          <img 
            src="https://i.pinimg.com/originals/b2/d8/32/b2d83267ffee58244f9a161c1b17b677.gif" 
            alt="Logo" 
            className={styles.logoGif}
          />
        </div>
      </div>
      <nav className={styles.navLinks}>
        {isLoading ? (
          <Spin />
        ) : user ? (
          <Space size="large" align="center">
            <span className={styles.balance}>Баланс: {user.balance.toFixed(2)} руб.</span>
            <Tooltip title="Корзина">
                <Link href="/cart">
                  <Badge count={itemCount} showZero>
                    <ShoppingCartOutlined className={styles.cartIcon} />
                  </Badge>
                </Link>
            </Tooltip>
            <Tooltip title="Профиль">
                <Link href="/profile">
                  <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#4E419D' }} />
                </Link>
            </Tooltip>
            {user.role === 'ADMIN' && (
              <Button
                ghost
                className={styles.adminButton}
                icon={<CrownOutlined />}
                onClick={() => router.push('/admin/dashboard')}
              >
                Админ-панель
              </Button>
            )}
            <Button onClick={handleLogout} ghost>Выйти</Button>
          </Space>
        ) : (
          <Space>
            <Button type="primary" onClick={() => router.push('/login')}>
              Войти
            </Button>
            <Button onClick={() => router.push('/register')} ghost>
              Регистрация
            </Button>
          </Space>
        )}
      </nav>
    </header>
  );
};

export default Header;