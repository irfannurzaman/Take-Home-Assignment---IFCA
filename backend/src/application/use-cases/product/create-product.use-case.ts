import { Inject, Injectable } from '@nestjs/common';
import type { IProductRepository } from '../../../domain/repositories/product.repository';
import { CreateProductDto } from '../../dto/product.dto';
import { Product } from '../../../domain/entities/product.entity';

@Injectable()
export class CreateProductUseCase {
    constructor(
        @Inject('IProductRepository')
        private readonly productRepository: IProductRepository,
    ) { }

    async execute(dto: CreateProductDto): Promise<Product> {
        const product = new Product(undefined, dto.name, dto.category, dto.price);
        return this.productRepository.create(product);
    }
}
