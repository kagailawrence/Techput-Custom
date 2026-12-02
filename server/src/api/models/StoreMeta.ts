import { Column, Entity, PrimaryColumn } from 'typeorm';

const numericTransformer = {
    to: (value: number) => value,
    from: (value: string | number) => (value === null || value === undefined ? 0 : Number(value)),
};

@Entity({ name: 'store_meta' })
export class StoreMeta {

    @PrimaryColumn({ type: 'int' })
    public id: number;

    @Column()
    public name: string;

    @Column({ type: 'text', default: '' })
    public description: string;

    @Column({ default: 'KES' })
    public currency: string;

    @Column({ name: 'total_products', type: 'int', default: 0 })
    public totalProducts: number;

    @Column({ name: 'total_categories', type: 'int', default: 0 })
    public totalCategories: number;

    @Column({ name: 'whatsapp_number', default: '' })
    public whatsappNumber: string;

    @Column({ name: 'support_email', default: '' })
    public supportEmail: string;

    @Column({ name: 'support_phone', default: '' })
    public supportPhone: string;

    @Column({ default: '' })
    public address: string;

    @Column({ name: 'tax_rate', type: 'numeric', precision: 5, scale: 2, default: 16, transformer: numericTransformer })
    public taxRate: number;

    @Column({ name: 'shipping_fee', type: 'numeric', precision: 12, scale: 2, default: 500, transformer: numericTransformer })
    public shippingFee: number;

    @Column({ name: 'free_shipping_threshold', type: 'numeric', precision: 12, scale: 2, default: 15000, transformer: numericTransformer })
    public freeShippingThreshold: number;

    @Column({ name: 'low_stock_threshold', type: 'int', default: 5 })
    public lowStockThreshold: number;

    @Column({ name: 'order_notifications', default: true })
    public orderNotifications: boolean;

    @Column({ name: 'whatsapp_checkout_enabled', default: true })
    public whatsappCheckoutEnabled: boolean;

}
