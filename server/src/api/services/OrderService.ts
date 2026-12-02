import { Service } from 'typedi';
import { getRepository } from 'typeorm';

import { Logger, LoggerInterface } from '../../decorators/Logger';
import { Order, OrderItem } from '../models/Order';
import { Product } from '../models/Product';
import { CustomerService } from './CustomerService';

const PAYMENT_LABELS: Record<string, string> = {
    mpesa: 'M-Pesa',
    cash: 'Cash on Delivery',
};

export interface CreateOrderInput {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    addressTwo?: string;
    town: string;
    county?: string;
    notes?: string;
    shippingFee?: number;
    paymentMethod?: string;
    channel?: string;
    items: Array<{
        id: number;
        title?: string;
        price?: number;
        discountedPrice?: number;
        quantity?: number;
        imgs?: { thumbnails?: string[] };
    }>;
}

@Service()
export class OrderService {

    constructor(
        private customerService: CustomerService,
        @Logger(__filename) private log: LoggerInterface
    ) { }

    public find(): Promise<Order[]> {
        this.log.info('Find all orders');
        return getRepository(Order).find({ order: { createdAt: 'DESC' } });
    }

    public findOne(id: string): Promise<Order | undefined> {
        return getRepository(Order).findOne(id);
    }

    public async createFromCheckout(input: CreateOrderInput): Promise<{ order: Order; customer: any }> {
        const orderRepo = getRepository(Order);
        const productRepo = getRepository(Product);

        const firstName = String(input.firstName || '').trim();
        const lastName = String(input.lastName || '').trim();
        const email = String(input.email || '').trim();
        const phone = String(input.phone || '').trim();
        const address = String(input.address || '').trim();
        const addressTwo = String(input.addressTwo || '').trim();
        const town = String(input.town || '').trim();
        const county = String(input.county || 'Nairobi').trim();
        const notes = String(input.notes || '').trim();
        const shippingFee = Math.max(0, Number(input.shippingFee || 0));
        const paymentKey = String(input.paymentMethod || 'mpesa').toLowerCase();
        const paymentMethod = PAYMENT_LABELS[paymentKey] || String(input.paymentMethod || 'M-Pesa');

        const products = await productRepo.find();
        const productById = new Map(products.map((p) => [Number(p.id), p]));

        const items: OrderItem[] = input.items.map((item) => {
            const product = productById.get(Number(item.id));
            const unitPrice = Number(
                (product && (product.discountedPrice || product.price)) ||
                item.discountedPrice ||
                item.price ||
                0
            );
            const quantity = Math.max(1, Number(item.quantity || 1));
            return {
                productId: Number(item.id),
                title: String((product && product.title) || item.title || 'Product'),
                price: unitPrice,
                sku: String((product && product.sku) || ''),
                image:
                    (product && product.imgs && product.imgs.thumbnails && product.imgs.thumbnails[0]) ||
                    (item.imgs && item.imgs.thumbnails && item.imgs.thumbnails[0]) ||
                    '/uploads/woocommerce-placeholder.webp',
                quantity,
            };
        });

        const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const total = subtotal + shippingFee;
        const customerName = `${firstName} ${lastName}`.trim();
        const shippingAddress = [address, addressTwo, town, county].filter(Boolean).join(', ');

        const customer = await this.customerService.upsertFromCheckout({
            name: customerName,
            email,
            phone,
            city: county,
            address: [address, town].filter(Boolean).join(', '),
        });

        const existingOrders = await orderRepo.find({ select: ['id'] });
        const year = new Date().getFullYear();
        let maxNum = 1052;
        for (const ord of existingOrders) {
            const match = String(ord.id || '').match(/(\d+)$/);
            if (match) {
                const n = parseInt(match[1], 10);
                if (n > maxNum) {
                    maxNum = n;
                }
            }
        }

        const order = orderRepo.create({
            id: `ORD-${year}-${maxNum + 1}`,
            customerId: customer.id,
            customerName,
            customerPhone: phone,
            customerEmail: email,
            shippingAddress,
            channel: input.channel || 'Storefront',
            paymentMethod,
            paymentStatus: 'pending',
            status: 'pending',
            createdAt: new Date().toISOString(),
            items,
            subtotal,
            shippingFee,
            total,
            notes,
        });

        const savedOrder = await orderRepo.save(order);
        return { order: savedOrder, customer };
    }

    public async updateStatus(
        id: string,
        updates: { status?: string; paymentStatus?: string; notes?: string }
    ): Promise<Order | undefined> {
        const repo = getRepository(Order);
        const existing = await repo.findOne(id);
        if (!existing) {
            return undefined;
        }
        if (updates.status !== undefined) {
            existing.status = updates.status;
        }
        if (updates.paymentStatus !== undefined) {
            existing.paymentStatus = updates.paymentStatus;
        }
        if (updates.notes !== undefined) {
            existing.notes = updates.notes;
        }
        return repo.save(existing);
    }

}
