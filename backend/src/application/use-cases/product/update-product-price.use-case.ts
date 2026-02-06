import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IProductRepository } from '../../../domain/repositories/product.repository';
import { UpdateProductPriceDto } from '../../dto/product.dto';
import { Product } from '../../../domain/entities/product.entity';

@Injectable()
export class UpdateProductPriceUseCase {
    constructor(
        @Inject('IProductRepository')
        private readonly productRepository: IProductRepository,
    ) { }

    async execute(id: string, dto: UpdateProductPriceDto): Promise<Product> {
        const product = await this.productRepository.findById(id);
        if (!product) throw new NotFoundException('Product not found');

        return this.productRepository.update(id, { price: dto.price });
    }
}
