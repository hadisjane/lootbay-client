'use client';

import React, { useState, useEffect } from 'react';
import { Typography, Row, Col, Card, Statistic, Spin, message } from 'antd';
import { UserOutlined, ShoppingCartOutlined, DollarCircleOutlined, BoxPlotOutlined } from '@ant-design/icons';
import { adminService } from '@/services/adminService';

const { Title } = Typography;

const DashboardPage = () => {
    const [stats, setStats] = useState({ users: 0, orders: 0, revenue: 0, products: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await adminService.getDashboardStats();
                setStats(data);
            } catch (error) {
                message.error('Не удалось загрузить статистику');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return <Spin size="large" />;
    }

    return (
        <>
            <Title level={2} style={{ color: '#fff' }}>Панель управления</Title>
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="Выручка"
                            value={stats.revenue}
                            precision={2}
                            prefix={<DollarCircleOutlined />}
                            suffix="руб."
                            valueStyle={{ color: '#27AE60' }} // successColor
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="Пользователи"
                            value={stats.users}
                            prefix={<UserOutlined />}
                            valueStyle={{ color: '#7B61FF' }} // primaryColor
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                   <Card bordered={false}>
                        <Statistic
                            title="Заказы"
                            value={stats.orders}
                            prefix={<ShoppingCartOutlined />}
                            valueStyle={{ color: '#F2994A' }} // warningColor
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="Товары"
                            value={stats.products}
                            prefix={<BoxPlotOutlined />}
                             valueStyle={{ color: '#fff' }}
                        />
                    </Card>
                </Col>
            </Row>
        </>
    );
};

export default DashboardPage;