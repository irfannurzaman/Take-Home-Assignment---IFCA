import { Body, Controller, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { CreateProductUseCase } from '../../application/use-cases/product/create-product.use-case';
import { ListProductsUseCase } from '../../application/use-cases/product/list-products.use-case';
import { UpdateProductPriceUseCase } from '../../application/use-cases/product/update-product-price.use-case';
import { CreateProductDto, UpdateProductPriceDto } from '../../application/dto/product.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductController {
    constructor(
        private readonly createProductUseCase: CreateProductUseCase,
        private readonly listProductsUseCase: ListProductsUseCase,
        private readonly updateProductPriceUseCase: UpdateProductPriceUseCase,
    ) { }

    @Post()
    async create(@Body() dto: CreateProductDto) {
        return this.createProductUseCase.execute(dto);
    }

    @Get()
    async findAll(@Query('category') category?: string) {
        return this.listProductsUseCase.execute(category);
    }

    @Put(':id/price')
    async updatePrice(@Param('id') id: string, @Body() dto: UpdateProductPriceDto) {
        return this.updateProductPriceUseCase.execute(id, dto);
    }
}
