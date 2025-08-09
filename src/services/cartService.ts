import api from './api';
import { Product } from './productService';

export interface CartItem {
    id: number;
    productId: number;
    quantity: number;
    product: Product;
}

export interface Cart {
    id: number;
    userId: number;
    items: CartItem[];
}

export const cartService = {
    getCart: async (): Promise<Cart> => {
        const { data } = await api.get('/cart');
        return data;
    },
    addToCart: async (productId: number, quantity: number = 1): Promise<CartItem> => {
        const { data } = await api.post('/cart', { productId, quantity });
        return data;
    },
    updateCart: async (productId: number, quantity: number): Promise<CartItem> => {
        const { data } = await api.patch('/cart', { productId, quantity });
        return data;
    },
    removeFromCart: async (productId: number): Promise<void> => {
        await api.delete('/cart', { data: { productId } });
    },
    clearCart: async (): Promise<void> => {
        await api.delete('/cart/clear');
    }
};