import { IsNotEmpty } from 'class-validator';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'categories' })
export class Category {

    @PrimaryColumn({ type: 'int' })
    public id: number;

    @IsNotEmpty()
    @Column()
    public title: string;

    @IsNotEmpty()
    @Column({ unique: true })
    public slug: string;

    @Column({ type: 'int', default: 0 })
    public count: number;

    @Column({ default: '/uploads/woocommerce-placeholder.webp' })
    public img: string;

}
