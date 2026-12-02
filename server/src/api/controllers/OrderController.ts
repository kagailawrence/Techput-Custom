import { BadRequestError, Body, Get, HttpCode, JsonController, NotFoundError, Param, Patch, Post } from 'routing-controllers';

import { Order } from '../models/Order';
import { CreateOrderInput, OrderService } from '../services/OrderService';

@JsonController('/orders')
export class OrderController {

    constructor(
        private orderService: OrderService
    ) { }

    @Get()
    public find(): Promise<Order[]> {
        return this.orderService.find();
    }

    @Get('/:id')
    public async one(@Param('id') id: string): Promise<Order> {
        const order = await this.orderService.findOne(id);
        if (!order) {
            throw new NotFoundError('Order not found');
        }
        return order;
    }

    @Post()
    @HttpCode(201)
    public async create(@Body() body: CreateOrderInput): Promise<{ order: Order; customer: any }> {
        const firstName = String((body && body.firstName) || '').trim();
        const lastName = String((body && body.lastName) || '').trim();
        const email = String((body && body.email) || '').trim();
        const phone = String((body && body.phone) || '').trim();
        const address = String((body && body.address) || '').trim();
        const town = String((body && body.town) || '').trim();
        const items = Array.isArray(body && body.items) ? body.items : [];

        if (!firstName || !lastName || !phone || !email || !address || !town) {
            throw new BadRequestError('Please fill in all required billing and delivery fields.');
        }

        if (items.length === 0) {
            throw new BadRequestError('Your cart is empty.');
        }

        return this.orderService.createFromCheckout({ ...body, items });
    }

    @Patch('/:id')
    public async updateStatus(
        @Param('id') id: string,
        @Body() body: { status?: string; paymentStatus?: string; notes?: string }
    ): Promise<Order> {
        const updated = await this.orderService.updateStatus(id, body);
        if (!updated) {
            throw new NotFoundError('Order not found');
        }
        return updated;
    }

}
