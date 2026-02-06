import { Inject, Injectable } from '@nestjs/common';
import type { IOrderRepository } from '../../../domain/repositories/order.repository';
import { Order } from '../../../domain/entities/order.entity';

@Injectable()
export class ListOrdersUseCase {
    constructor(
        @Inject('IOrderRepository')
        private readonly orderRepository: IOrderRepository,
    ) { }

    async execute(params?: { year?: number; month?: number }): Promise<Order[]> {
        if (params?.year && params?.month) {
            return this.orderRepository.findByMonth(params.year, params.month);
        }
        return this.orderRepository.findAll();
    }
}
