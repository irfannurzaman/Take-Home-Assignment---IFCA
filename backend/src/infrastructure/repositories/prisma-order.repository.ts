import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IOrderRepository } from '../../domain/repositories/order.repository';
import { Order } from '../../domain/entities/order.entity';
import { OrderItem } from '../../domain/entities/order-item.entity';

@Injectable()
export class PrismaOrderRepository implements IOrderRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(order: Order): Promise<Order> {
        const created = await this.prisma.order.create({
            data: {
                customerId: order.customerId,
                totalAmount: order.totalAmount,
                orderItems: {
                    create: order.orderItems?.map(item => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        unitPrice: item.unitPrice,
                    })),
                },
            },
            include: { orderItems: true },
        });

        return new Order(
            created.id,
            created.customerId,
            created.totalAmount,
            created.orderDate,
            created.orderItems.map(oi => new OrderItem(oi.id, oi.orderId, oi.productId, oi.quantity, oi.unitPrice))
        );
    }

    async findAll(): Promise<Order[]> {
        const orders = await this.prisma.order.findMany({ include: { orderItems: true } });
        return orders.map(o => new Order(
            o.id,
            o.customerId,
            o.totalAmount,
            o.orderDate,
            o.orderItems.map(oi => new OrderItem(oi.id, oi.orderId, oi.productId, oi.quantity, oi.unitPrice))
        ));
    }

    async findById(id: string): Promise<Order | null> {
        const o = await this.prisma.order.findUnique({ where: { id }, include: { orderItems: true } });
        if (!o) return null;
        return new Order(
            o.id,
            o.customerId,
            o.totalAmount,
            o.orderDate,
            o.orderItems.map(oi => new OrderItem(oi.id, oi.orderId, oi.productId, oi.quantity, oi.unitPrice))
        );
    }

    async findByMonth(year: number, month: number): Promise<Order[]> {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0, 23, 59, 59);

        const orders = await this.prisma.order.findMany({
            where: {
                orderDate: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            include: { orderItems: true },
        });

        return orders.map(o => new Order(
            o.id,
            o.customerId,
            o.totalAmount,
            o.orderDate,
            o.orderItems.map(oi => new OrderItem(oi.id, oi.orderId, oi.productId, oi.quantity, oi.unitPrice))
        ));
    }

    async getOrderDetails(): Promise<any[]> {
        return this.prisma.$queryRaw`
      SELECT 
        c.name AS customer_name, 
        p.name AS product_name, 
        CAST(oi.quantity AS INTEGER) as quantity,
        CAST(oi.quantity * oi."unitPrice" AS FLOAT) AS total_price
      FROM "Order" o
      JOIN "Customer" c ON o."customerId" = c.id
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Product" p ON oi."productId" = p.id
    `;
    }

    async getTotalQuantitySold(): Promise<any[]> {
        return this.prisma.$queryRaw`
      SELECT 
        p.name, 
        CAST(SUM(oi.quantity) AS INTEGER) AS total_quantity_sold
      FROM "OrderItem" oi
      JOIN "Product" p ON oi."productId" = p.id
      GROUP BY p.name
    `;
    }

    async getRevenueByCategory(): Promise<any[]> {
        return this.prisma.$queryRaw`
      SELECT 
        p.category, 
        CAST(SUM(oi.quantity * oi."unitPrice") AS FLOAT) AS total_revenue
      FROM "OrderItem" oi
      JOIN "Product" p ON oi."productId" = p.id
      GROUP BY p.category
    `;
    }

    async getTopCustomers(limit: number): Promise<any[]> {
        return this.prisma.$queryRaw`
      SELECT 
        c.name, 
        CAST(SUM(o."totalAmount") AS FLOAT) AS total_spent
      FROM "Customer" c
      JOIN "Order" o ON c.id = o."customerId"
      GROUP BY c.id, c.name
      ORDER BY total_spent DESC
      LIMIT ${limit}
    `;
    }
}
