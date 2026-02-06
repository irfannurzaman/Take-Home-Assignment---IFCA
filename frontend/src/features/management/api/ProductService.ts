import api from '../../../shared/api/api-client';
import { Product } from '../types/management.types';

export const ProductService = {
    async getProducts(category?: string) {
        const response = await api.get<Product[]>('/products', {
            params: { category },
        });
        return response.data;
    },

    async createProduct(data: Omit<Product, 'id' | 'createdAt'>) {
        const response = await api.post<Product>('/products', data);
        return response.data;
    },

    async updatePrice(id: string, price: number) {
        const response = await api.put<Product>(`/products/${id}/price`, { price });
        return response.data;
    },
};
