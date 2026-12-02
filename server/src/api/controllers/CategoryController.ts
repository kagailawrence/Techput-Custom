import { Body, Delete, Get, JsonController, NotFoundError, Param, Post, Put } from 'routing-controllers';

import { Category } from '../models/Category';
import { CategoryService } from '../services/CategoryService';

@JsonController('/categories')
export class CategoryController {

    constructor(
        private categoryService: CategoryService
    ) { }

    @Get()
    public find(): Promise<Category[]> {
        return this.categoryService.find();
    }

    @Get('/:id')
    public async one(@Param('id') id: string): Promise<Category> {
        const numericId = Number(id);
        const category = Number.isFinite(numericId)
            ? await this.categoryService.findOne(numericId)
            : await this.categoryService.findBySlug(id);
        if (!category) {
            throw new NotFoundError('Category not found');
        }
        return category;
    }

    @Post()
    public create(@Body() body: Partial<Category>): Promise<Category> {
        return this.categoryService.create(body);
    }

    @Put('/:id')
    public async update(@Param('id') id: number, @Body() body: Partial<Category>): Promise<Category> {
        const updated = await this.categoryService.update(Number(id), body);
        if (!updated) {
            throw new NotFoundError('Category not found');
        }
        return updated;
    }

    @Delete('/:id')
    public delete(@Param('id') id: number): Promise<void> {
        return this.categoryService.delete(Number(id));
    }

}
