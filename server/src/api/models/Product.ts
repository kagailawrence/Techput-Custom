import { IsNotEmpty } from 'class-validator';
import { Column, Entity, PrimaryColumn } from 'typeorm';

export interface ProductImages {
    thumbnails: string[];
    previews: string[];
}

const numericTransformer = {
    to: (value: number) => value,
    from: (value: string | number) => (value === null || value === undefined ? 0 : Number(value)),
};

@Entity({ name: 'products' })
export class Product {

    @PrimaryColumn({ type: 'int' })
    public id: number;

    @IsNotEmpty()
    @Column()
    public title: string;

    @IsNotEmpty()
    @Column({ unique: true })
    public slug: string;

    @Column({ type: 'int', default: 0 })
    public reviews: number;

    @Column({ type: 'numeric', precision: 12, scale: 2, default: 0, transformer: numericTransformer })
    public price: number;

    @Column({ name: 'discounted_price', type: 'numeric', precision: 12, scale: 2, default: 0, transformer: numericTransformer })
    public discountedPrice: number;

    @Column({ default: '' })
    public sku: string;

    @Column({ name: 'stock_status', default: 'instock' })
    public stockStatus: string;

    @Column({ default: '' })
    public category: string;

    @Column({ type: 'jsonb', default: () => "'[]'" })
    public categories: string[];

    @Column({ name: 'category_ids', type: 'jsonb', default: () => "'[]'" })
    public categoryIds: number[];

    @Column({ default: '' })
    public brand: string;

    @Column({ name: 'short_description', type: 'text', default: '' })
    public shortDescription: string;

    @Column({ type: 'text', default: '' })
    public description: string;

    @Column({ type: 'jsonb', default: () => `'{"thumbnails":[],"previews":[]}'` })
    public imgs: ProductImages;

}
