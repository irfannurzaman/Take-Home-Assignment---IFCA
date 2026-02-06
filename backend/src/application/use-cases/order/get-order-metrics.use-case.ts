import { Inject, Injectable } from '@nestjs/common';
import type { IOrderRepository } from '../../../domain/repositories/order.repository';

@Injectable()
export class GetOrderMetricsUseCase {
    constructor(
        @Inject('IOrderRepository')
        private readonly orderRepository: IOrderRepository,
    ) { }

    async getOrderDetails() {
        return this.orderRepository.getOrderDetails();
    }

    async getTotalQuantitySold() {
        return this.orderRepository.getTotalQuantitySold();
    }

    async getRevenueByCategory() {
        return this.orderRepository.getRevenueByCategory();
    }

    async getTopCustomers(limit: number = 3) {
        return this.orderRepository.getTopCustomers(limit);
    }
}
