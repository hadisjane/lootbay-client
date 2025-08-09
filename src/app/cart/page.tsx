'use client';

import React from 'react';
import { useCart } from '@/hooks/useCart';
import { List, Button, Spin, Typography, Result, Row, Col, Card, Statistic, InputNumber, message, Avatar } from 'antd';
import { DeleteOutlined, ShoppingOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { orderService } from '@/services/orderService';
import { useAuth } from '@/hooks/useAuth';

const { Title, Text } = Typography;

const CartPage: React.FC = () => {
    const { cart, loading, removeFromCart, updateQuantity, clearCart, fetchCart } = useCart();
    const { fetchProfile } = useAuth(); // Предполагаем, что в useAuth есть метод для обновления профиля
    const router = useRouter();

    const handleCreateOrder = async () => {
        try {
            await orderService.createOrder();
            message.success('Заказ успешно создан! Деньги списаны с вашего баланса.');
            await fetchCart(); // Обновляем корзину (она должна стать пустой)
            await fetchProfile(); // Обновляем баланс в профиле
            router.push('/profile'); // Перенаправляем на страницу профиля, где будет история заказов
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || 'Не удалось создать заказ.';
            message.error(errorMessage);
        }
    };
    
    const total = cart?.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0) || 0;

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <Result
                status="404"
                title="Ваша корзина пуста"
                subTitle="Похоже, вы еще ничего не добавили."
                extra={<Link href="/"><Button type="primary">На главную</Button></Link>}
            />
        );
    }

    return (
        <div>
            <Title level={2}>Корзина</Title>
            <Row gutter={16}>
                <Col xs={24} lg={18}>
                    <List
                        itemLayout="horizontal"
                        dataSource={cart.items}
                        renderItem={item => (
                            <List.Item
                                actions={[
                                    <InputNumber
                                        min={1}
                                        max={item.product.stock}
                                        value={item.quantity}
                                        onChange={(value) => updateQuantity(item.productId, value || 1)}
                                    />,
                                    <Button type="text" danger icon={<DeleteOutlined />} onClick={() => removeFromCart(item.productId)} />
                                ]}
                            >
                                <List.Item.Meta
                                    title={<Link href={`/products/${item.productId}`}>{item.product.name}</Link>}
                                    description={`${item.product.price} руб.`}
                                />
                            </List.Item>
                        )}
                    />
                </Col>
                <Col xs={24} lg={6}>
                    <Card>
                        <Statistic title="Итого" value={total.toFixed(2)} suffix="руб." />
                        <Button type="primary" style={{ marginTop: 16, width: '100%' }} onClick={handleCreateOrder}>
                            Оформить заказ
                        </Button>
                        <Button type="text" danger style={{ marginTop: 8, width: '100%' }} onClick={clearCart}>
                            Очистить корзину
                        </Button>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default CartPage;