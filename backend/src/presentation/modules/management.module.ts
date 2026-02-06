import { Module } from '@nestjs/common';
import { CustomerController } from '../controllers/customer.controller';
import { ProductController } from '../controllers/product.controller';
import { OrderController } from '../controllers/order.controller';
import { OrderMetricsController } from '../controllers/order-metrics.controller';
import { ManagementController } from '../controllers/management.controller';

import { CreateCustomerUseCase } from '../../application/use-cases/customer/create-customer.use-case';
import { ListCustomersUseCase } from '../../application/use-cases/customer/list-customers.use-case';
import { CreateProductUseCase } from '../../application/use-cases/product/create-product.use-case';
import { ListProductsUseCase } from '../../application/use-cases/product/list-products.use-case';
import { UpdateProductPriceUseCase } from '../../application/use-cases/product/update-product-price.use-case';
import { CreateOrderUseCase } from '../../application/use-cases/order/create-order.use-case';
import { ListOrdersUseCase } from '../../application/use-cases/order/list-orders.use-case';
import { GetOrderMetricsUseCase } from '../../application/use-cases/order/get-order-metrics.use-case';
import { SeedDataUseCase } from '../../application/use-cases/management/seed-data.use-case';

import { PrismaCustomerRepository } from '../../infrastructure/repositories/prisma-customer.repository';
import { PrismaProductRepository } from '../../infrastructure/repositories/prisma-product.repository';
import { PrismaOrderRepository } from '../../infrastructure/repositories/prisma-order.repository';

@Module({
    controllers: [
        CustomerController,
        ProductController,
        OrderController,
        OrderMetricsController,
        ManagementController,
    ],
    providers: [
        CreateCustomerUseCase,
        ListCustomersUseCase,
        CreateProductUseCase,
        ListProductsUseCase,
        UpdateProductPriceUseCase,
        CreateOrderUseCase,
        ListOrdersUseCase,
        GetOrderMetricsUseCase,
        SeedDataUseCase,
        {
            provide: 'ICustomerRepository',
            useClass: PrismaCustomerRepository,
        },
        {
            provide: 'IProductRepository',
            useClass: PrismaProductRepository,
        },
        {
            provide: 'IOrderRepository',
            useClass: PrismaOrderRepository,
        },
    ],
})
export class ManagementModule { }
