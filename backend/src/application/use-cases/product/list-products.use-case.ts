import { Inject, Injectable } from '@nestjs/common';
import type { IProductRepository } from '../../../domain/repositories/product.repository';
import { Product } from '../../../domain/entities/product.entity';

@Injectable()
export class ListProductsUseCase {
    constructor(
        @Inject('IProductRepository')
        private readonly productRepository: IProductRepository,
    ) { }

    async execute(category?: string): Promise<Product[]> {
        if (category) {
            return this.productRepository.findByCategory(category);
        }
        return this.productRepository.findAll();
    }
}
