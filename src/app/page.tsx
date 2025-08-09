'use client';

import React, { useEffect, useState } from 'react';
import { productService, Product } from '@/services/productService';
import { Card, Col, Row, Typography, Spin, Pagination, Input } from 'antd';
import Link from 'next/link';
import styles from './HomePage.module.css'; // Import styles

const { Title, Text } = Typography;
const { Search } = Input;

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const { data, meta } = await productService.findAll({ page: currentPage, search: searchTerm });
        setProducts(data);
        setTotal(meta.total);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, searchTerm]);

  const handleSearch = (value: string) => {
    setCurrentPage(1);
    setSearchTerm(value);
  };
  
  return (
    <div>
      <Title level={2}>Каталог товаров</Title>
      <Search
        placeholder="Поиск по товарам"
        onSearch={handleSearch}
        style={{ marginBottom: '1rem' }}
        enterButton
      />
      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <Spin size="large" />
        </div>
      ) : (
        <>
          <Row gutter={[16, 24]}>
            {products.map((product) => (
              <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                <Link href={`/products/${product.id}`} passHref>
                  <Card
                    hoverable
                    className={styles.productCard}
                    cover={
                      <div className={styles.imageWrapper}>
                        <img alt={product.name} src={product.imageUrl || 'https://via.placeholder.com/300'} className={styles.productImage} />
                      </div>
                    }
                    bodyStyle={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}
                  >
                    <div className={styles.cardBody}>
                       <Title level={5} className={styles.metaTitle}>{product.name}</Title>
                       <Text className={styles.metaPrice}>{product.price} руб.</Text>
                    </div>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
          <Pagination
            current={currentPage}
            total={total}
            pageSize={10} 
            onChange={(page) => setCurrentPage(page)}
            style={{ marginTop: '20px', textAlign: 'center' }}
          />
        </>
      )}
    </div>
  );
}