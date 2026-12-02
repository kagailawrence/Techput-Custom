import { Body, Delete, Get, JsonController, NotFoundError, Param, Post, Put, QueryParam } from 'routing-controllers';

import { Product } from '../models/Product';
import { ProductService } from '../services/ProductService';

@JsonController('/products')
export class ProductController {

    constructor(
        private productService: ProductService
    ) { }

    @Get()
    public find(
        @QueryParam('search') search?: string,
        @QueryParam('category') category?: string,
        @QueryParam('categoryId') categoryId?: number,
        @QueryParam('stockStatus') stockStatus?: string
    ): Promise<Product[]> {
        return this.productService.find({ search, category, categoryId, stockStatus });
    }

    @Get('/:id')
    public async one(@Param('id') id: string): Promise<Product> {
        const numericId = Number(id);
        const product = Number.isFinite(numericId)
            ? await this.productService.findOne(numericId)
            : await this.productService.findBySlug(id);
        if (!product) {
            throw new NotFoundError('Product not found');
        }
        return product;
    }

    @Post()
    public create(@Body() body: Partial<Product>): Promise<Product> {
        return this.productService.create(body);
    }

    @Put('/:id')
    public async update(@Param('id') id: number, @Body() body: Partial<Product>): Promise<Product> {
        const updated = await this.productService.update(Number(id), body);
        if (!updated) {
            throw new NotFoundError('Product not found');
        }
        return updated;
    }

    @Delete('/:id')
    public delete(@Param('id') id: number): Promise<void> {
        return this.productService.delete(Number(id));
    }

}
