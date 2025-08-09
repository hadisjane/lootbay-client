import api from './api';
import { ProductType } from '@/types';

export interface Product {
    id: number;
    name: string;
    description: string | null;
    price: number;
    imageUrl: string | null;
    type: ProductType;
    stock: number;
    isActive: boolean;
}

interface FindAllParams {
    page?: number;
    limit?: number;
    search?: string;
    type?: ProductType;
}

interface PaginatedProducts {
    data: Product[];
    meta: {
        total: number;
        page: number;
        limit: number;
        lastPage: number;
    };
}

export const productService = {
    findAll: async (params: FindAllParams): Promise<PaginatedProducts> => {
        const { data } = await api.get('/products', { params });
        return data;
    },
    findOne: async (id: number): Promise<Product> => {
        const { data } = await api.get(`/products/${id}`);
        return data;
    },
    create: async (productData: Omit<Product, 'id'>): Promise<Product> => {
        const { data } = await api.post('/admin/products', productData);
        return data;
    },
    update: async (id: number, productData: Partial<Product>): Promise<Product> => {
        const { data } = await api.patch(`/admin/products/${id}`, productData);
        return data;
    },
    remove: async (id: number): Promise<void> => {
        await api.patch(`/admin/products/remove/${id}`);
    }
};