'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Table, message, Tag } from 'antd';
import { userService } from '@/services/userService';
import { User } from '@/hooks/useAuth';
import moment from 'moment';

const UsersAdminPage = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    
    const fetchUsers = useCallback(async () => {
        setLoading(true);
        try {
            const response = await userService.getAllUsers();
            setUsers(response.data);
        } catch (error) {
            message.error('Не удалось загрузить пользователей');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const columns = [
        { title: 'ID', dataIndex: 'id', key: 'id' },
        { title: 'Имя', dataIndex: 'username', key: 'username' },
        { title: 'Email', dataIndex: 'email', key: 'email' },
        { title: 'Баланс', dataIndex: 'balance', key: 'balance', render: (balance: number) => `${balance.toFixed(2)} руб.` },
        { 
            title: 'Роль', 
            dataIndex: 'role', 
            key: 'role',
            render: (role: string) => <Tag color={role === 'ADMIN' ? 'gold' : 'blue'}>{role}</Tag>
        },
        { title: 'Дата регистрации', dataIndex: 'createdAt', key: 'createdAt', render: (date: string) => moment(date).format('YYYY-MM-DD') },
    ];

    return (
        <div>
           <Table
                dataSource={users}
                columns={columns}
                loading={loading}
                rowKey="id"
                title={() => <h2>Управление пользователями</h2>}
            />
        </div>
    );
};

export default UsersAdminPage;