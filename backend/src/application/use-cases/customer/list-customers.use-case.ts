import { Inject, Injectable } from '@nestjs/common';
import type { ICustomerRepository } from '../../../domain/repositories/customer.repository';
import { Customer } from '../../../domain/entities/customer.entity';

@Injectable()
export class ListCustomersUseCase {
    constructor(
        @Inject('ICustomerRepository')
        private readonly customerRepository: ICustomerRepository,
    ) { }

    async execute(city?: string, search?: string): Promise<Customer[]> {
        return this.customerRepository.findAll({ city, search });
    }
}
