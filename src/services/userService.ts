import api from './api';
import { User } from '@/hooks/useAuth'; // Assuming User type is defined in useAuth

interface PaginatedUsers {
    data: User[];
    meta: {
        total: number;
        page: number;
        limit: number;
        lastPage: number;
    };
}


export const userService = {
    getAllUsers: async (): Promise<PaginatedUsers> => {
        const { data } = await api.get('/admin/users');
        return data;
    }
    // TODO: Add methods for updating/deleting users if needed (maybe 2 years later)
};