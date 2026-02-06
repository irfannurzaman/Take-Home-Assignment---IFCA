import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IProductRepository } from '../../domain/repositories/product.repository';
import { Product } from '../../domain/entities/product.entity';

@Injectable()
export class PrismaProductRepository implements IProductRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(product: Product): Promise<Product> {
        const created = await this.prisma.product.create({
            data: {
                name: product.name,
                category: product.category,
                price: product.price,
            },
        });
        return new Product(created.id, created.name, created.category, created.price, created.createdAt);
    }

    async findAll(): Promise<Product[]> {
        const products = await this.prisma.product.findMany();
        return products.map(p => new Product(p.id, p.name, p.category, p.price, p.createdAt));
    }

    async findById(id: string): Promise<Product | null> {
        const product = await this.prisma.product.findUnique({ where: { id } });
        if (!product) return null;
        return new Product(product.id, product.name, product.category, product.price, product.createdAt);
    }

    async findByCategory(category: string): Promise<Product[]> {
        const products = await this.prisma.product.findMany({ where: { category } });
        return products.map(p => new Product(p.id, p.name, p.category, p.price, p.createdAt));
    }

    async update(id: string, product: Partial<Product>): Promise<Product> {
        const updated = await this.prisma.product.update({
            where: { id },
            data: {
                name: product.name,
                category: product.category,
                price: product.price,
            },
        });
        return new Product(updated.id, updated.name, updated.category, updated.price, updated.createdAt);
    }
}
