import api from './api';
import { Cart } from './cartService';
import { Order, OrderStatus } from '@/types';

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        total: number;
        page: number;
        limit: number;
        lastPage: number;
    };
}

export interface OrderQueryParams {
    page?: number;
    limit?: number;
    status?: OrderStatus;
    search?: string;
}

export const orderService = {
    createOrder: async (): Promise<Order> => {
        const { data } = await api.post('/orders');
        return data;
    },
    
    getUserOrders: async (): Promise<Order[]> => {
        const { data } = await api.get('/orders');
        return data;
    },
    
    cancelOrder: async (orderId: number): Promise<void> => {
        await api.patch(`/orders/${orderId}/cancel`);
    },
    
    getAllOrders: async (params: OrderQueryParams = {}): Promise<PaginatedResponse<Order>> => {
        const { data } = await api.get('/admin/orders', { 
            params: {
                page: params.page || 1,
                limit: params.limit || 10,
                status: params.status,
                search: params.search
            } 
        });
        return data;
    },
    
    updateOrderStatus: async (orderId: number, status: OrderStatus): Promise<void> => {
        await api.patch(`/admin/orders/${orderId}/status`, { status });
    }
};