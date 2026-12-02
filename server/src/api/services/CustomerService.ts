import { Service } from 'typedi';
import { getRepository } from 'typeorm';

import { Logger, LoggerInterface } from '../../decorators/Logger';
import { Customer } from '../models/Customer';

@Service()
export class CustomerService {

    constructor(
        @Logger(__filename) private log: LoggerInterface
    ) { }

    public find(): Promise<Customer[]> {
        this.log.info('Find all customers');
        return getRepository(Customer).find({ order: { joinedAt: 'DESC' } });
    }

    public findOne(id: string): Promise<Customer | undefined> {
        return getRepository(Customer).findOne(id);
    }

    public async upsertFromCheckout(input: {
        name: string;
        email: string;
        phone: string;
        city: string;
        address: string;
    }): Promise<Customer> {
        const repo = getRepository(Customer);
        const customers = await repo.find();
        const normalizedEmail = input.email.trim().toLowerCase();
        const normalizedPhone = input.phone.replace(/\s+/g, '');

        let existing = customers.find(
            (c) =>
                (c.email && c.email.toLowerCase() === normalizedEmail) ||
                (c.phone && c.phone.replace(/\s+/g, '') === normalizedPhone)
        );

        if (existing) {
            existing.name = input.name;
            existing.phone = input.phone;
            existing.city = input.city;
            existing.address = input.address;
            if (existing.segment === 'New') {
                existing.segment = 'Returning';
            }
            return repo.save(existing);
        }

        let maxNum = 1006;
        for (const c of customers) {
            const match = String(c.id || '').match(/(\d+)$/);
            if (match) {
                const n = parseInt(match[1], 10);
                if (n > maxNum) {
                    maxNum = n;
                }
            }
        }

        const created = repo.create({
            id: `CUST-${maxNum + 1}`,
            name: input.name,
            email: input.email,
            phone: input.phone,
            city: input.city,
            address: input.address,
            segment: 'New',
            joinedAt: new Date().toISOString().slice(0, 10),
        });
        return repo.save(created);
    }

}
