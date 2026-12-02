import { Service } from 'typedi';
import { getRepository } from 'typeorm';

import { Logger, LoggerInterface } from '../../decorators/Logger';
import { Product } from '../models/Product';

export interface ProductFilter {
    search?: string;
    category?: string;
    categoryId?: number;
    stockStatus?: string;
}

@Service()
export class ProductService {

    constructor(
        @Logger(__filename) private log: LoggerInterface
    ) { }

    public async find(filter?: ProductFilter): Promise<Product[]> {
        this.log.info('Find products');
        const products = await getRepository(Product).find({ order: { id: 'ASC' } });
        if (!filter) {
            return products;
        }

        const search = filter.search ? filter.search.trim().toLowerCase() : '';
        const category = filter.category ? filter.category.trim().toLowerCase() : '';
        const categoryId = filter.categoryId ? Number(filter.categoryId) : 0;
        const stockStatus = filter.stockStatus ? filter.stockStatus.trim().toLowerCase() : '';

        return products.filter((p) => {
            if (search) {
                const hay = `${p.title} ${p.sku} ${p.category} ${p.brand}`.toLowerCase();
                if (!hay.includes(search)) {
                    return false;
                }
            }
            if (category) {
                const cats = Array.isArray(p.categories) ? p.categories.map((c) => c.toLowerCase()) : [];
                if (p.category.toLowerCase() !== category && !cats.includes(category)) {
                    return false;
                }
            }
            if (categoryId > 0) {
                const ids = Array.isArray(p.categoryIds) ? p.categoryIds.map(Number) : [];
                if (!ids.includes(categoryId)) {
                    return false;
                }
            }
            if (stockStatus && p.stockStatus.toLowerCase() !== stockStatus) {
                return false;
            }
            return true;
        });
    }

    public findOne(id: number): Promise<Product | undefined> {
        return getRepository(Product).findOne(id);
    }

    public findBySlug(slug: string): Promise<Product | undefined> {
        return getRepository(Product).findOne({ where: { slug } });
    }

    public async create(data: Partial<Product>): Promise<Product> {
        const repo = getRepository(Product);
        if (!data.id) {
            const all = await repo.find({ select: ['id'] });
            const maxId = all.reduce((max, p) => (p.id > max ? p.id : max), 1000);
            data.id = maxId + 1;
        }
        if (data.slug) {
            const baseSlug = data.slug;
            let candidate = baseSlug;
            let suffix = 2;
            while (await repo.findOne({ where: { slug: candidate } })) {
                candidate = `${baseSlug}-${suffix}`;
                suffix += 1;
            }
            data.slug = candidate;
        }
        return repo.save(repo.create(data));
    }

    public async update(id: number, data: Partial<Product>): Promise<Product | undefined> {
        const repo = getRepository(Product);
        const existing = await repo.findOne(id);
        if (!existing) {
            return undefined;
        }
        Object.assign(existing, data, { id });
        return repo.save(existing);
    }

    public async delete(id: number): Promise<void> {
        await getRepository(Product).delete(id);
    }

}
