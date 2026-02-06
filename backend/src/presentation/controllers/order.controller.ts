import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { CreateOrderUseCase } from '../../application/use-cases/order/create-order.use-case';
import { ListOrdersUseCase } from '../../application/use-cases/order/list-orders.use-case';
import { CreateOrderDto } from '../../application/dto/order.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrderController {
    constructor(
        private readonly createOrderUseCase: CreateOrderUseCase,
        private readonly listOrdersUseCase: ListOrdersUseCase,
    ) { }

    @Post()
    async create(@Body() dto: CreateOrderDto) {
        return this.createOrderUseCase.execute(dto);
    }

    @Get()
    async findAll(@Query('year') year?: string, @Query('month') month?: string) {
        const y = year ? parseInt(year) : undefined;
        const m = month ? parseInt(month) : undefined;
        return this.listOrdersUseCase.execute({ year: y, month: m });
    }
}
