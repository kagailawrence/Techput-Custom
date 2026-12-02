import { Get, JsonController, NotFoundError, Param } from 'routing-controllers';

import { Customer } from '../models/Customer';
import { CustomerService } from '../services/CustomerService';

@JsonController('/customers')
export class CustomerController {

    constructor(
        private customerService: CustomerService
    ) { }

    @Get()
    public find(): Promise<Customer[]> {
        return this.customerService.find();
    }

    @Get('/:id')
    public async one(@Param('id') id: string): Promise<Customer> {
        const customer = await this.customerService.findOne(id);
        if (!customer) {
            throw new NotFoundError('Customer not found');
        }
        return customer;
    }

}
