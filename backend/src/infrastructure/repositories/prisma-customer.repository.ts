import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ICustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer } from '../../domain/entities/customer.entity';

@Injectable()
export class PrismaCustomerRepository implements ICustomerRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(customer: Customer): Promise<Customer> {
        const created = await this.prisma.customer.create({
            data: {
                name: customer.name,
                email: customer.email,
                city: customer.city,
            },
        });
        return new Customer(created.id, created.name, created.email, created.city, created.createdAt);
    }

    async findAll(params?: { search?: string; city?: string }): Promise<Customer[]> {
        const { search, city } = params || {};

        const where: any = {};

        if (city) {
            where.city = city;
        }

        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
            ];
        }

        const customers = await this.prisma.customer.findMany({ where });
        return customers.map(c => new Customer(c.id, c.name, c.email, c.city, c.createdAt));
    }

    async findById(id: string): Promise<Customer | null> {
        const customer = await this.prisma.customer.findUnique({ where: { id } });
        if (!customer) return null;
        return new Customer(customer.id, customer.name, customer.email, customer.city, customer.createdAt);
    }

    async findByCity(city: string): Promise<Customer[]> {
        const customers = await this.prisma.customer.findMany({ where: { city } });
        return customers.map(c => new Customer(c.id, c.name, c.email, c.city, c.createdAt));
    }
}
