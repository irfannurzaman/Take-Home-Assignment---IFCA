import { Order } from '../entities/order.entity';

export interface IOrderRepository {
    create(order: Order): Promise<Order>;
    findAll(): Promise<Order[]>;
    findById(id: string): Promise<Order | null>;
    findByMonth(year: number, month: number): Promise<Order[]>;

    // Custom queries from user requirements
    getOrderDetails(): Promise<any[]>;
    getTotalQuantitySold(): Promise<any[]>;
    getRevenueByCategory(): Promise<any[]>;
    getTopCustomers(limit: number): Promise<any[]>;
}
