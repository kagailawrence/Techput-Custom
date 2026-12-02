import { IsEmail, IsNotEmpty } from 'class-validator';
import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({ name: 'customers' })
export class Customer {

    @PrimaryColumn()
    public id: string;

    @IsNotEmpty()
    @Column()
    public name: string;

    @IsEmail()
    @Column({ default: '' })
    public email: string;

    @Column({ default: '' })
    public phone: string;

    @Column({ default: 'Nairobi' })
    public city: string;

    @Column({ default: '' })
    public address: string;

    @Column({ default: 'New' })
    public segment: string;

    @Column({ name: 'joined_at', default: '' })
    public joinedAt: string;

}
