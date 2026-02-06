import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { CreateCustomerUseCase } from '../../application/use-cases/customer/create-customer.use-case';
import { ListCustomersUseCase } from '../../application/use-cases/customer/list-customers.use-case';
import { CreateCustomerDto } from '../../application/dto/customer.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@Controller('customers')
@UseGuards(JwtAuthGuard)
export class CustomerController {
    constructor(
        private readonly createCustomerUseCase: CreateCustomerUseCase,
        private readonly listCustomersUseCase: ListCustomersUseCase,
    ) { }

    @Post()
    async create(@Body() dto: CreateCustomerDto) {
        return this.createCustomerUseCase.execute(dto);
    }

    @Get()
    async findAll(@Query('city') city?: string, @Query('search') search?: string) {
        return this.listCustomersUseCase.execute(city, search);
    }
}
