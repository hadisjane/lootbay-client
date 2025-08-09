'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { orderService } from '@/services/orderService';
import { List, Spin, Typography, Card, Tag, Descriptions, Button, message, Popconfirm } from 'antd';
import moment from 'moment';
import { useAuth } from '@/hooks/useAuth';

const { Title } = Typography;

const OrdersPage: React.FC = () => {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { fetchProfile } = useAuth();

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        try {
            const userOrders = await orderService.getUserOrders();
            setOrders(userOrders);
        } catch (error) {
            console.error("Failed to fetch orders", error);
            message.error('Не удалось загрузить заказы.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchOrders();
    }, []);
    
    const handleCancelOrder = async (orderId: number) => {
        try {
            await orderService.cancelOrder(orderId);
            message.success('Заказ успешно отменен. Средства возвращены на баланс.');
            await fetchOrders(); // Refresh orders list
            await fetchProfile(); // Refresh balance in header
        } catch (error) {
            message.error('Не удалось отменить заказ.');
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;
    }

    return (
        <div>
            <Title level={2}>Мои заказы</Title>
            <List
                grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2, xl: 3, xxl: 3 }}
                dataSource={orders}
                renderItem={order => (
                    <List.Item>
                        <Card 
                            title={`Заказ #${order.id}`}
                            extra={
                                order.status === 'PENDING' && (
                                    <Popconfirm
                                       title={<span style={{ color: '#E0E0E0' }}>Вы уверены, что хотите отменить заказ?</span>}
                                       onConfirm={() => handleCancelOrder(order.id)}
                                       okText="Да"
                                       cancelText="Нет"
                                       overlayStyle={{
                                           backgroundColor: '#162447', // componentBg from theme
                                           borderRadius: '8px',
                                       }}
                                       overlayInnerStyle={{
                                           backgroundColor: '#162447', // componentBg from theme
                                       }}
                                   >
                                        <Button type="primary" danger>
                                            Отменить
                                        </Button>
                                    </Popconfirm>
                                )
                            }
                        >
                            <Descriptions bordered column={1} size="small">
                                <Descriptions.Item label="Дата">
                                    {moment(order.createdAt).format('YYYY-MM-DD HH:mm')}
                                </Descriptions.Item>
                                <Descriptions.Item label="Сумма">{order.total.toFixed(2)} руб.</Descriptions.Item>
                                <Descriptions.Item label="Статус">
                                    <Tag color={order.status === 'COMPLETED' ? 'green' : order.status === 'PENDING' ? 'orange' : 'red'}>
                                        {order.status}
                                    </Tag>
                                </Descriptions.Item>
                                <Descriptions.Item label="Товары">
                                    <ul>
                                        {order.items.map((item: any) => (
                                            <li key={item.id}>
                                                {item.product.name} x {item.quantity}
                                            </li>
                                        ))}
                                    </ul>
                                </Descriptions.Item>
                            </Descriptions>
                        </Card>
                    </List.Item>
                )}
            />
        </div>
    );
};

export default OrdersPage;