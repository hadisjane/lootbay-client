import api from './api';
import { Product } from './productService';

interface PaginatedResponse<T> {
    data: T[];
    meta: {
        total: number;
        page: number;
        limit: number;
        lastPage: number;
    };
}

export const adminService = {
    getDashboardStats: async () => {
        const { data } = await api.get('/admin/stats');
        return data;
    },

    // Product Management
    getAllProducts: async (params: { 
        limit?: number; 
        page?: number; 
        search?: string;
        includeInactive?: boolean;
    } = {}): Promise<PaginatedResponse<Product>> => {
        const { data } = await api.get('/admin/products', { 
            params: { 
                ...params, 
                includeInactive: params.includeInactive ?? true 
            } 
        });
        return data;
    },
    createProduct: async (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
        const { data } = await api.post('/admin/products', productData);
        return data;
    },
    updateProduct: async (id: number, productData: Partial<Product>) => {
        const { data } = await api.patch(`/admin/products/${id}`, productData);
        return data;
    },
    removeProduct: async (id: number) => {
        const { data } = await api.patch(`/admin/products/remove/${id}`);
        return data;
    },
    deleteProduct: async (id: number) => {
        await api.delete(`/admin/products/${id}`);
    },
};