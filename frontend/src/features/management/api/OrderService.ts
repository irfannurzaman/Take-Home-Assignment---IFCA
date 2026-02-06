import api from '../../../shared/api/api-client';
import {
    Order,
    OrderDetailReport,
    ProductQuantityReport,
    RevenueCategoryReport,
    TopCustomerReport,
} from '../types/management.types';

export const OrderService = {
    async getOrders(year?: number, month?: number) {
        const response = await api.get<Order[]>('/orders', {
            params: { year, month },
        });
        return response.data;
    },

    async createOrder(data: { customerId: string; items: { productId: string; quantity: number }[] }) {
        const response = await api.post<Order>('/orders', data);
        return response.data;
    },

    // Reporting
    async getOrderDetails() {
        const response = await api.get<OrderDetailReport[]>('/metrics/order-details');
        return response.data;
    },

    async getTotalQuantitySold() {
        const response = await api.get<ProductQuantityReport[]>('/metrics/total-quantity-sold');
        return response.data;
    },

    async getRevenueByCategory() {
        const response = await api.get<RevenueCategoryReport[]>('/metrics/revenue-by-category');
        return response.data;
    },

    async getTopCustomers(limit: number = 3) {
        const response = await api.get<TopCustomerReport[]>('/metrics/top-customers', {
            params: { limit },
        });
        return response.data;
    },
};
