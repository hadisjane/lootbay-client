'use client';

import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Select, message, Popconfirm, Tag, Switch, Tooltip } from 'antd';
import { adminService } from '@/services/adminService';
import { Product } from '@/services/productService';
import { ProductType } from '@/types';
import { EditOutlined, DeleteOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';

const { Option } = Select;

const ProductsAdminPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [form] = Form.useForm();
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [searchValue, setSearchValue] = useState('');

    const fetchProducts = async (page = 1, pageSize = 10, search = '') => {
        setLoading(true);
        try {
            const response = await adminService.getAllProducts({ 
                page, 
                limit: pageSize,
                search,
                includeInactive: true
            });
            
            setProducts(response.data);
            
            // Update pagination state with the response from the server
            setPagination(prev => ({
                ...prev,
                current: page,
                pageSize,
                total: response.meta.total,
            }));
        } catch (error) {
            console.error('Ошибка при загрузке товаров:', error);
            message.error('Не удалось загрузить товары');
        } finally {
            setLoading(false);
        }
    };

    const handleTableChange = (newPagination: any, filters: any, sorter: any) => {
        // Update pagination state and fetch new data
        setPagination(prev => ({
            ...prev,
            current: newPagination.current,
            pageSize: newPagination.pageSize,
        }));
        
        fetchProducts(newPagination.current, newPagination.pageSize, searchValue);
    };

    const handleSearch = (value: string) => {
        // Reset to first page when searching
        setSearchValue(value);
        setPagination(prev => ({
            ...prev,
            current: 1,
        }));
        fetchProducts(1, pagination.pageSize, value);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const showModal = (product?: Product) => {
        if (product) {
            setEditingProduct(product);
            form.setFieldsValue(product);
        } else {
            setEditingProduct(null);
            form.resetFields();
        }
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
    };

    const onFinish = async (values: any) => {
        try {
            if (editingProduct) {
                await adminService.updateProduct(editingProduct.id, values);
                message.success('Товар успешно обновлен');
            } else {
                await adminService.createProduct(values);
                message.success('Товар успешно создан');
            }
            setIsModalVisible(false);
            fetchProducts();
        } catch (error) {
            message.error('Произошла ошибка при сохранении товара');
        }
    };

    const handleRemove = async (id: number) => {
        try {
            await adminService.removeProduct(id);
            message.success('Товар снят с публикации');
            fetchProducts();
        } catch (error) {
            message.error('Не удалось скрыть товар');
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await adminService.deleteProduct(id);
            message.success('Товар успешно удален навсегда');
            fetchProducts();
        } catch (error) {
            message.error('Не удалось удалить товар');
        }
    };

    const handleStatusChange = async (id: number, isActive: boolean) => {
        try {
            await adminService.updateProduct(id, { isActive });
            message.success(`Статус товара обновлен`);
            fetchProducts();
        } catch (error) {
            message.error('Не удалось изменить статус');
        }
    }


    const columns = [
        { 
            title: 'ID', 
            dataIndex: 'id', 
            key: 'id', 
            sorter: (a: Product, b: Product) => a.id - b.id 
        },
        { 
            title: 'Название', 
            dataIndex: 'name', 
            key: 'name',
            filterDropdown: () => (
                <div style={{ padding: 8 }}>
                    <Input.Search
                        placeholder="Поиск по названию"
                        value={searchValue}
                        onChange={e => setSearchValue(e.target.value)}
                        onSearch={handleSearch}
                        style={{ width: 200 }}
                        
                    />
                </div>
            ),
        },
        { 
            title: 'Цена', 
            dataIndex: 'price', 
            key: 'price', 
            sorter: (a: Product, b: Product) => a.price - b.price,
        },
        { 
            title: 'Кол-во', 
            dataIndex: 'stock', 
            key: 'stock', 
            sorter: (a: Product, b: Product) => a.stock - b.stock 
        },
        { title: 'Тип', dataIndex: 'type', key: 'type' },
        {
            title: 'Статус',
            dataIndex: 'isActive',
            key: 'isActive',
            render: (isActive: boolean, record: Product) => (
                <Tooltip title={isActive ? "Активен" : "Скрыт"}>
                    <Switch
                        checked={isActive}
                        onChange={(checked) => handleStatusChange(record.id, checked)}
                        checkedChildren={<EyeOutlined />}
                        unCheckedChildren={<EyeInvisibleOutlined />}
                    />
                </Tooltip>
            ),
        },
        {
            title: 'Действия',
            key: 'action',
            render: (_: any, record: Product) => (
                <span>
                    <Tooltip title="Редактировать">
                        <Button type="link" icon={<EditOutlined />} onClick={() => showModal(record)} />
                    </Tooltip>
                    <Tooltip title="Удалить навсегда">
                        <Popconfirm title="Вы уверены, что хотите удалить товар навсегда?" onConfirm={() => handleDelete(record.id)}>
                            <Button type="link" danger icon={<DeleteOutlined />} />
                        </Popconfirm>
                    </Tooltip>
                </span>
            ),
        },
    ];

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Управление товарами</h1>
                <div className="flex items-center gap-4">
                    <Input.Search 
                        placeholder="Поиск по названию"
                        value={searchValue}
                        onChange={e => setSearchValue(e.target.value)}
                        onSearch={handleSearch}
                        style={{ width: 300 }}
                        allowClear
                    />
                    <Button type="primary" onClick={() => showModal()}>
                        Создать товар
                    </Button>
                </div>
            </div>
            
            <Table 
                columns={columns} 
                dataSource={products} 
                rowKey="id"
                loading={loading}
                pagination={{
                    ...pagination,
                    showSizeChanger: true,
                    showTotal: (total, range) => `${range[0]}-${range[1]} из ${total} товаров`,
                    pageSizeOptions: ['10', '20', '50', '100'],
                    showQuickJumper: true,
                }}
                onChange={handleTableChange}
                scroll={{ x: 'max-content' }}
            />

            <Modal
                title={editingProduct ? 'Редактировать товар' : 'Добавить товар'}
                visible={isModalVisible}
                onCancel={handleCancel}
                footer={null}
            >
                <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ isActive: true }}>
                    <Form.Item name="name" label="Название" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="description" label="Описание">
                        <Input.TextArea />
                    </Form.Item>
                    <Form.Item name="price" label="Цена" rules={[{ required: true, type: 'number' }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="stock" label="Количество" rules={[{ required: true, type: 'number' }]}>
                        <InputNumber min={0} style={{ width: '100%' }} />
                    </Form.Item>
                    <Form.Item name="imageUrl" label="URL изображения">
                        <Input />
                    </Form.Item>
                    <Form.Item name="type" label="Тип" rules={[{ required: true }]}>
                        <Select>
                            {Object.values(ProductType).map(type => (
                                <Option key={type} value={type}>{type}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            Сохранить
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ProductsAdminPage;