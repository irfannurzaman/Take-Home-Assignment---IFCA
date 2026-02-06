import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IOrderRepository } from '../../../domain/repositories/order.repository';
import type { IProductRepository } from '../../../domain/repositories/product.repository';
import { CreateOrderDto } from '../../dto/order.dto';
import { Order } from '../../../domain/entities/order.entity';
import { OrderItem } from '../../../domain/entities/order-item.entity';

@Injectable()
export class CreateOrderUseCase {
    constructor(
        @Inject('IOrderRepository')
        private readonly orderRepository: IOrderRepository,
        @Inject('IProductRepository')
        private readonly productRepository: IProductRepository,
    ) { }

    async execute(dto: CreateOrderDto): Promise<Order> {
        let totalAmount = 0;
        const orderItems: OrderItem[] = [];

        for (const item of dto.items) {
            const product = await this.productRepository.findById(item.productId);
            if (!product) throw new NotFoundException(`Product ${item.productId} not found`);

            const unitPrice = product.price;
            totalAmount += unitPrice * item.quantity;

            orderItems.push(new OrderItem(undefined, '', product.id!, item.quantity, unitPrice));
        }

        const order = new Order(undefined, dto.customerId, totalAmount, new Date(), orderItems);
        return this.orderRepository.create(order);
    }
}
