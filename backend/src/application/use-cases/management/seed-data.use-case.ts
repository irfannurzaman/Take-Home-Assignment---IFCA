import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../infrastructure/prisma/prisma.service';

@Injectable()
export class SeedDataUseCase {
    constructor(private readonly prisma: PrismaService) { }

    async execute() {
        // 1. Clear existing data (optional, but safer for a clean demo)
        // We only clear Customers, Products, and Orders. Users are kept.
        await this.prisma.orderItem.deleteMany();
        await this.prisma.order.deleteMany();
        await this.prisma.product.deleteMany();
        await this.prisma.customer.deleteMany();

        // 2. Create Customers
        const customers = await Promise.all([
            this.prisma.customer.create({ data: { name: 'Ahmad Faisal', email: 'ahmad@example.com', city: 'Kuala Lumpur' } }),
            this.prisma.customer.create({ data: { name: 'Sarah Lee', email: 'sarah@example.com', city: 'Penang' } }),
            this.prisma.customer.create({ data: { name: 'Ridwan Kamil', email: 'ridwan@example.com', city: 'Bandung' } }),
            this.prisma.customer.create({ data: { name: 'Jessica Tan', email: 'jessica@example.com', city: 'Singapore' } }),
        ]);

        // 3. Create Products
        const products = await Promise.all([
            this.prisma.product.create({ data: { name: 'Bluetooth Speaker', category: 'Electronics', price: 150.00 } }),
            this.prisma.product.create({ data: { name: 'Mechanical Keyboard', category: 'Electronics', price: 95.50 } }),
            this.prisma.product.create({ data: { name: 'Ergonomic Chair', category: 'Furniture', price: 299.99 } }),
            this.prisma.product.create({ data: { name: 'Coffee Beans (1kg)', category: 'Food & Beverage', price: 25.00 } }),
            this.prisma.product.create({ data: { name: 'Wireless Mouse', category: 'Electronics', price: 45.00 } }),
        ]);

        // 4. Create Orders
        // Order 1: Ahmad Faisal buys Speaker and Mouse
        await this.prisma.order.create({
            data: {
                customerId: customers[0].id,
                totalAmount: 195.00,
                orderDate: new Date('2024-03-10'),
                orderItems: {
                    create: [
                        { productId: products[0].id, quantity: 1, unitPrice: 150.00 },
                        { productId: products[4].id, quantity: 1, unitPrice: 45.00 },
                    ]
                }
            }
        });

        // Order 2: Sarah Lee buys Chair
        await this.prisma.order.create({
            data: {
                customerId: customers[1].id,
                totalAmount: 299.99,
                orderDate: new Date('2024-03-15'),
                orderItems: {
                    create: [
                        { productId: products[2].id, quantity: 1, unitPrice: 299.99 },
                    ]
                }
            }
        });

        // Order 3: Ahmad Faisal buys another Speaker
        await this.prisma.order.create({
            data: {
                customerId: customers[0].id,
                totalAmount: 150.00,
                orderDate: new Date('2024-03-20'),
                orderItems: {
                    create: [
                        { productId: products[0].id, quantity: 1, unitPrice: 150.00 },
                    ]
                }
            }
        });

        // Order 4: Ridwan Kamil buys Coffee beans x 4
        await this.prisma.order.create({
            data: {
                customerId: customers[2].id,
                totalAmount: 100.00,
                orderDate: new Date('2024-03-25'),
                orderItems: {
                    create: [
                        { productId: products[3].id, quantity: 4, unitPrice: 25.00 },
                    ]
                }
            }
        });

        return { message: 'Demo data seeded successfully' };
    }
}
