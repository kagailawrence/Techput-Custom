import { Service } from 'typedi';
import { getRepository } from 'typeorm';

import { StoreMeta } from '../models/StoreMeta';

@Service()
export class StoreMetaService {

    public async get(): Promise<StoreMeta> {
        const repo = getRepository(StoreMeta);
        const existing = await repo.findOne(1);
        if (existing) {
            return existing;
        }
        return repo.create({
            id: 1,
            name: 'Techput Solutions LTD',
            description: 'Techput Solutions LTD Your One-Stop Technology Shop in Kenya.',
            currency: 'KES',
            totalProducts: 0,
            totalCategories: 0,
            whatsappNumber: '254715380655',
            supportEmail: 'sales@techput.co.ke',
            supportPhone: '+254 715 380 655',
            address: 'Nairobi, Kenya',
            taxRate: 16,
            shippingFee: 500,
            freeShippingThreshold: 15000,
            lowStockThreshold: 5,
            orderNotifications: true,
            whatsappCheckoutEnabled: true,
        });
    }

    public async update(data: Partial<StoreMeta>): Promise<StoreMeta> {
        const repo = getRepository(StoreMeta);
        const current = await this.get();
        Object.assign(current, data, { id: 1 });
        return repo.save(current);
    }

}
