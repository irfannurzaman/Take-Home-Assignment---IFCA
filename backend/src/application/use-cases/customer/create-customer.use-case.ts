import { Inject, Injectable } from '@nestjs/common';
import type { ICustomerRepository } from '../../../domain/repositories/customer.repository';
import { CreateCustomerDto } from '../../dto/customer.dto';
import { Customer } from '../../../domain/entities/customer.entity';

@Injectable()
export class CreateCustomerUseCase {
    constructor(
        @Inject('ICustomerRepository')
        private readonly customerRepository: ICustomerRepository,
    ) { }

    async execute(dto: CreateCustomerDto): Promise<Customer> {
        const customer = new Customer(undefined, dto.name, dto.email, dto.city);
        return this.customerRepository.create(customer);
    }
}
