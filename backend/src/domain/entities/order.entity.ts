import { OrderItem } from './order-item.entity';

export class Order {
    constructor(
        public readonly id: string | undefined,
        public readonly customerId: string,
        public readonly totalAmount: number,
        public readonly orderDate: Date,
        public readonly orderItems?: OrderItem[],
    ) { }
}
