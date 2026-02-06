import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { GetOrderMetricsUseCase } from '../../application/use-cases/order/get-order-metrics.use-case';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@Controller('metrics')
@UseGuards(JwtAuthGuard)
export class OrderMetricsController {
    constructor(private readonly metricsUseCase: GetOrderMetricsUseCase) { }

    @Get('order-details')
    async getOrderDetails() {
        return this.metricsUseCase.getOrderDetails();
    }

    @Get('total-quantity-sold')
    async getTotalQuantitySold() {
        return this.metricsUseCase.getTotalQuantitySold();
    }

    @Get('revenue-by-category')
    async getRevenueByCategory() {
        return this.metricsUseCase.getRevenueByCategory();
    }

    @Get('top-customers')
    async getTopCustomers(@Query('limit') limit?: string) {
        const l = limit ? parseInt(limit) : 3;
        return this.metricsUseCase.getTopCustomers(l);
    }
}
