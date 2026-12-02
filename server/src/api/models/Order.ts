import { IsNotEmpty } from 'class-validator';
import { Column, Entity, PrimaryColumn } from 'typeorm';

export interface OrderItem {
    productId: number;
    title: string;
    price: number;
    sku: string;
    image: string;
    quantity: number;
}

const numericTransformer = {
    to: (value: number) => value,
    from: (value: string | number) => (value === null || value === undefined ? 0 : Number(value)),
};

@Entity({ name: 'orders' })
export class Order {

    @PrimaryColumn()
    public id: string;

    @Column({ name: 'customer_id' })
    public customerId: string;

    @IsNotEmpty()
    @Column({ name: 'customer_name' })
    public customerName: string;

    @Column({ name: 'customer_phone', default: '' })
    public customerPhone: string;

    @Column({ name: 'customer_email', default: '' })
    public customerEmail: string;

    @Column({ name: 'shipping_address', type: 'text', default: '' })
    public shippingAddress: string;

    @Column({ default: 'Storefront' })
    public channel: string;

    @Column({ name: 'payment_method', default: 'M-Pesa' })
    public paymentMethod: string;

    @Column({ name: 'payment_status', default: 'pending' })
    public paymentStatus: string;

    @Column({ default: 'pending' })
    public status: string;

    @Column({ name: 'created_at' })
    public createdAt: string;

    @Column({ type: 'jsonb', default: () => "'[]'" })
    public items: OrderItem[];

    @Column({ type: 'numeric', precision: 12, scale: 2, default: 0, transformer: numericTransformer })
    public subtotal: number;

    @Column({ name: 'shipping_fee', type: 'numeric', precision: 12, scale: 2, default: 0, transformer: numericTransformer })
    public shippingFee: number;

    @Column({ type: 'numeric', precision: 12, scale: 2, default: 0, transformer: numericTransformer })
    public total: number;

    @Column({ type: 'text', default: '' })
    public notes: string;

}
