export enum ProductType {
    SKIN = 'SKIN',
    KEY = 'KEY',
    CASE = 'CASE',
    OTHER = 'OTHER'
}

export enum OrderStatus {
    PENDING = 'PENDING',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED'
}

export enum Role {
    USER = 'USER',
    ADMIN = 'ADMIN'
}

export interface User {
    id: number;
    username: string;
    email: string;
    role: Role;
    balance: number;
}

export interface Product {
    id: number;
    name: string;
    description: string | null;
    price: number;
    imageUrl: string | null;
    type: ProductType;
    stock: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface OrderItem {
    id: number;
    quantity: number;
    product: Product;
}

export interface Order {
    id: number;
    total: number;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
    user: User;
    items: OrderItem[];
}