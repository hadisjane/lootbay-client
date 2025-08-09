'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { productService, Product } from '@/services/productService';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { Spin, Row, Col, Image, Typography, Button, message } from 'antd';

const { Title, Paragraph, Text } = Typography;

const ProductDetailPage: React.FC = () => {
    const params = useParams();
    const id = Number(params.id);
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const { user } = useAuth();

    useEffect(() => {
        if (id) {
            const fetchProduct = async () => {
                setLoading(true);
                try {
                    const data = await productService.findOne(id);
                    setProduct(data);
                } catch (error) {
                    console.error('Failed to fetch product:', error);
                    message.error('Не удалось загрузить товар.');
                } finally {
                    setLoading(false);
                }
            };
            fetchProduct();
        }
    }, [id]);

    const handleAddToCart = async () => {
        if (!user) {
            message.error('Пожалуйста, войдите, чтобы добавлять товары в корзину.');
            return;
        }
        if (product) {
            await addToCart(product.id, 1);
            message.success(`${product.name} добавлен в корзину!`);
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;
    }

    if (!product) {
        return <div style={{ textAlign: 'center', padding: '50px' }}><Title level={3}>Товар не найден или снят с продажи.</Title></div>;
    }

    return (
        <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
                <Image
                    width="100%"
                    src={product.imageUrl || 'https://via.placeholder.com/400'}
                    alt={product.name}
                />
            </Col>
            <Col xs={24} md={12}>
                <Title level={2}>{product.name}</Title>
                <Paragraph>{product.description}</Paragraph>
                <Text strong style={{ fontSize: '24px' }}>{product.price} руб.</Text>
                <Paragraph>
                    В наличии: {product.stock > 0 ? product.stock : <Text type="danger">Нет в наличии</Text>}
                </Paragraph>
                <Button type="primary" size="large" onClick={handleAddToCart} disabled={product.stock === 0}>
                    Добавить в корзину
                </Button>
            </Col>
        </Row>
    );
};

export default ProductDetailPage;