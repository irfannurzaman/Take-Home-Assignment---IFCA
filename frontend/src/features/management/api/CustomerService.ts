import api from '../../../shared/api/api-client';
import { Customer } from '../types/management.types';

export const CustomerService = {
    async getCustomers(params?: { city?: string; search?: string }) {
        const response = await api.get<Customer[]>('/customers', {
            params,
        });
        return response.data;
    },

    async createCustomer(data: Omit<Customer, 'id' | 'createdAt'>) {
        const response = await api.post<Customer>('/customers', data);
        return response.data;
    },
};
