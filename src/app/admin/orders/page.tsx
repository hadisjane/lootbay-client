'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
    Table, 
    Tag, 
    message, 
    Typography, 
    Tooltip, 
    Button, 
    Modal, 
    Select, 
    Space, 
    Input,
    SelectProps
} from 'antd';
import { orderService, PaginatedResponse, OrderQueryParams } from '@/services/orderService';
import { Order, OrderStatus } from '@/types';
import moment from 'moment';
import { EditOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

const statusOptions: SelectProps['options'] = [
    { value: 'PENDING', label: 'В обработке' },
    { value: 'PROCESSING', label: 'В работе' },
    { value: 'SHIPPED', label: 'Отправлен' },
    { value: 'DELIVERED', label: 'Доставлен' },
    { value: 'CANCELLED', label: 'Отменен' },
];

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case 'COMPLETED': return 'green';
        case 'PENDING': return 'orange';
        case 'CANCELLED': return 'red';
        default: return 'default';
    }
};

const getStatusLabel = (status: OrderStatus) => {
    return statusOptions.find(opt => opt.value === status)?.label || status;
};

const OrdersAdminPage = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [editingOrder, setEditingOrder] = useState<Order | null>(null);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0,
    });
    const [filters, setFilters] = useState({
        status: undefined as OrderStatus | undefined,
        search: '',
    });

    const fetchOrders = useCallback(async (page = 1, pageSize = 10) => {
        setLoading(true);
        try {
            const params: OrderQueryParams = {
                page,
                limit: pageSize,
                status: filters.status,
                search: filters.search || undefined,
            };
            
            const response = await orderService.getAllOrders(params);
            setOrders(response.data);
            
            setPagination(prev => ({
                ...prev,
                current: page,
                pageSize,
                total: response.meta.total,
            }));
        } catch (error) {
            console.error('Ошибка при загрузке заказов:', error);
            message.error('Не удалось загрузить заказы');
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchOrders(pagination.current, pagination.pageSize);
    }, [fetchOrders, pagination.current, pagination.pageSize]);
    
    const handleTableChange = (newPagination: any) => {
        setPagination(prev => ({
            ...prev,
            current: newPagination.current,
            pageSize: newPagination.pageSize,
        }));
    };
    
    const handleStatusFilter = (value: OrderStatus) => {
        setFilters(prev => ({
            ...prev,
            status: value || undefined,
        }));
        setPagination(prev => ({
            ...prev,
            current: 1, // Reset to first page when changing filters
        }));
    };
    
    const handleSearch = (value: string) => {
        setFilters(prev => ({
            ...prev,
            search: value,
        }));
        setPagination(prev => ({
            ...prev,
            current: 1, // Reset to first page when searching
        }));
    };
    
    const resetFilters = () => {
        setFilters({
            status: undefined,
            search: '',
        });
        setPagination(prev => ({
            ...prev,
            current: 1,
        }));
    };
    
    const showEditModal = (order: Order) => {
        setEditingOrder(order);
        setIsModalVisible(true);
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
        setEditingOrder(null);
    };

    const handleStatusChange = async (newStatus: OrderStatus) => {
        if (!editingOrder) return;
        try {
            await orderService.updateOrderStatus(editingOrder.id, newStatus);
            message.success(`Статус заказа #${editingOrder.id} обновлен`);
            fetchOrders();
        } catch (error) {
            message.error('Не удалось обновить статус');
        } finally {
            handleModalCancel();
        }
    };

    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id', width: 80, sorter: (a: Order, b: Order) => a.id - b.id },
        { 
            title: 'Пользователь', 
            dataIndex: 'user', 
            key: 'user',
            render: (user: any) => (
                <div>
                    <Text strong>{user?.username || 'N/A'}</Text><br/>
                    <Text type="secondary">{user?.email || ''}</Text>
                </div>
            )
        },
        { 
            title: 'Сумма', 
            dataIndex: 'total', 
            key: 'total', 
            width: 120,
            sorter: (a: Order, b: Order) => a.total - b.total,
            render: (total: number) => `${total.toFixed(2)} руб.` 
        },
        { 
            title: 'Дата', 
            dataIndex: 'createdAt', 
            key: 'createdAt',
            width: 150,
            sorter: (a: Order, b: Order) => moment(a.createdAt).unix() - moment(b.createdAt).unix(),
            render: (date: string) => moment(date).format('DD.MM.YY HH:mm') 
        },
        {
            title: 'Статус',
            dataIndex: 'status',
            key: 'status',
            width: 150,
            filters: Object.values(OrderStatus).map(s => ({ text: s, value: s})),
            onFilter: (value: any, record: Order) => record.status.indexOf(value) === 0,
            render: (status: OrderStatus, record: Order) => (
                <Space>
                    <Tag color={getStatusColor(status)}>{status}</Tag>
                    <Tooltip title="Изменить статус">
                       <Button shape="circle" icon={<EditOutlined />} size="small" onClick={() => showEditModal(record)} />
                    </Tooltip>
                </Space>
            ),
        },
    ];

    const expandedRowRender = (record: Order) => {
        const productColumns = [
            { title: 'Товар', dataIndex: ['product', 'name'], key: 'name' },
            { title: 'Кол-во', dataIndex: 'quantity', key: 'quantity', width: 80 },
            { title: 'Цена за шт.', dataIndex: ['product', 'price'], key: 'price', width: 120, render: (price: number) => `${price.toFixed(2)} руб.`},
        ];
        return <Table columns={productColumns} dataSource={record.items} pagination={false} size="small" bordered/>;
    };

    return (
        <>
            <Title level={2} style={{ color: '#fff' }}>Управление заказами</Title>

            <Table
                dataSource={orders}
                columns={columns}
                loading={loading}
                rowKey="id"
                size="small"
                bordered
                expandable={{ expandedRowRender }}
                pagination={{
                    current: pagination.current,
                    pageSize: 10,
                    total: pagination.total,
                    showTotal: (total) => `Всего ${total} заказов`,
                    onChange: (page) => handleTableChange({ current: page, pageSize: 10 })
                }}
                onChange={handleTableChange}
            />
            {editingOrder && (
                 <Modal
                    title={`Изменить статус заказа #${editingOrder.id}`}
                    visible={isModalVisible}
                    onCancel={handleModalCancel}
                    footer={null}
                    destroyOnClose
                >
                    <p>Текущий статус: <Tag color={getStatusColor(editingOrder.status)}>{editingOrder.status}</Tag></p>
                    <Select
                        defaultValue={editingOrder.status}
                        style={{ width: '100%' }}
                        onChange={handleStatusChange}
                    >
                        {Object.values(OrderStatus).map(s => (
                            <Option key={s} value={s}>{s}</Option>
                        ))}
                    </Select>
                </Modal>
            )}
        </>
    );
};

export default OrdersAdminPage;