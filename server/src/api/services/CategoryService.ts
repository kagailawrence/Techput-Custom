import { Service } from 'typedi';
import { getRepository } from 'typeorm';

import { Logger, LoggerInterface } from '../../decorators/Logger';
import { Category } from '../models/Category';

@Service()
export class CategoryService {

    constructor(
        @Logger(__filename) private log: LoggerInterface
    ) { }

    public find(): Promise<Category[]> {
        this.log.info('Find all categories');
        return getRepository(Category).find({ order: { id: 'ASC' } });
    }

    public findOne(id: number): Promise<Category | undefined> {
        return getRepository(Category).findOne(id);
    }

    public findBySlug(slug: string): Promise<Category | undefined> {
        return getRepository(Category).findOne({ where: { slug } });
    }

    public async create(category: Partial<Category>): Promise<Category> {
        const repo = getRepository(Category);
        if (!category.id) {
            const all = await repo.find({ select: ['id'] });
            const maxId = all.reduce((max, c) => (c.id > max ? c.id : max), 7740);
            category.id = maxId + 1;
        }
        if (category.slug) {
            const baseSlug = category.slug;
            let candidate = baseSlug;
            let suffix = 2;
            while (await repo.findOne({ where: { slug: candidate } })) {
                candidate = `${baseSlug}-${suffix}`;
                suffix += 1;
            }
            category.slug = candidate;
        }
        return repo.save(repo.create(category));
    }

    public async update(id: number, data: Partial<Category>): Promise<Category | undefined> {
        const repo = getRepository(Category);
        const existing = await repo.findOne(id);
        if (!existing) {
            return undefined;
        }
        Object.assign(existing, data, { id });
        return repo.save(existing);
    }

    public async delete(id: number): Promise<void> {
        await getRepository(Category).delete(id);
    }

}
