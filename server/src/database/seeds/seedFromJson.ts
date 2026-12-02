import 'reflect-metadata';

import * as fs from 'fs';
import * as path from 'path';
import { createConnection } from 'typeorm';

import { Category } from '../../api/models/Category';
import { Customer } from '../../api/models/Customer';
import { Order } from '../../api/models/Order';
import { Product } from '../../api/models/Product';
import { StoreMeta } from '../../api/models/StoreMeta';
import { env } from '../../env';

const DATA_DIR = path.resolve(process.cwd(), '..', 'src', 'data');

function readJson<T>(filename: string, fallback: T): T {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) {
        return fallback;
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
}

async function seed(): Promise<void> {
    const connection = await createConnection({
        type: env.db.type as any,
        host: env.db.host,
        port: env.db.port,
        username: env.db.username,
        password: env.db.password,
        database: env.db.database,
        synchronize: true,
        logging: false,
        entities: [Category, Product, Customer, Order, StoreMeta],
    });

    const categoriesData = readJson<any[]>('categories.json', []);
    const productsData = readJson<any[]>('products.json', []);
    const customersData = readJson<any[]>('customers.json', []);
    const ordersData = readJson<any[]>('orders.json', []);
    const storeMetaData = readJson<any>('store-meta.json', {});

    const categoryRepo = connection.getRepository(Category);
    for (const item of categoriesData) {
        await categoryRepo.save(categoryRepo.create({
            id: Number(item.id),
            title: String(item.title || ''),
            slug: String(item.slug || ''),
            count: Number(item.count || 0),
            img: String(item.img || '/uploads/woocommerce-placeholder.webp'),
        }));
    }

    const productRepo = connection.getRepository(Product);
    for (const item of productsData) {
        await productRepo.save(productRepo.create({
            id: Number(item.id),
            title: String(item.title || ''),
            slug: String(item.slug || ''),
            reviews: Number(item.reviews || 0),
            price: Number(item.price || 0),
            discountedPrice: Number(item.discountedPrice || item.price || 0),
            sku: String(item.sku || ''),
            stockStatus: String(item.stockStatus || 'instock'),
            category: String(item.category || ''),
            categories: Array.isArray(item.categories) ? item.categories : [],
            categoryIds: Array.isArray(item.categoryIds) ? item.categoryIds.map(Number) : [],
            brand: String(item.brand || ''),
            shortDescription: String(item.shortDescription || ''),
            description: String(item.description || ''),
            imgs: item.imgs || { thumbnails: [], previews: [] },
        }));
    }

    const customerRepo = connection.getRepository(Customer);
    for (const item of customersData) {
        await customerRepo.save(customerRepo.create({
            id: String(item.id),
            name: String(item.name || ''),
            email: String(item.email || ''),
            phone: String(item.phone || ''),
            city: String(item.city || 'Nairobi'),
            address: String(item.address || ''),
            segment: String(item.segment || 'New'),
            joinedAt: String(item.joinedAt || ''),
        }));
    }

    const orderRepo = connection.getRepository(Order);
    for (const item of ordersData) {
        await orderRepo.save(orderRepo.create({
            id: String(item.id),
            customerId: String(item.customerId || ''),
            customerName: String(item.customerName || ''),
            customerPhone: String(item.customerPhone || ''),
            customerEmail: String(item.customerEmail || ''),
            shippingAddress: String(item.shippingAddress || ''),
            channel: String(item.channel || 'Storefront'),
            paymentMethod: String(item.paymentMethod || 'M-Pesa'),
            paymentStatus: String(item.paymentStatus || 'pending'),
            status: String(item.status || 'pending'),
            createdAt: String(item.createdAt || new Date().toISOString()),
            items: Array.isArray(item.items) ? item.items : [],
            subtotal: Number(item.subtotal || 0),
            shippingFee: Number(item.shippingFee || 0),
            total: Number(item.total || 0),
            notes: String(item.notes || ''),
        }));
    }

    const storeMetaRepo = connection.getRepository(StoreMeta);
    await storeMetaRepo.save(storeMetaRepo.create({
        id: 1,
        name: String(storeMetaData.name || 'Techput Solutions LTD'),
        description: String(storeMetaData.description || ''),
        currency: String(storeMetaData.currency || 'KES'),
        totalProducts: productsData.length,
        totalCategories: categoriesData.length,
        whatsappNumber: String(storeMetaData.whatsappNumber || '254715380655'),
        supportEmail: String(storeMetaData.supportEmail || 'sales@techput.co.ke'),
        supportPhone: String(storeMetaData.supportPhone || '+254 715 380 655'),
        address: String(storeMetaData.address || 'Nairobi, Kenya'),
        taxRate: Number(storeMetaData.taxRate !== undefined ? storeMetaData.taxRate : 16),
        shippingFee: Number(storeMetaData.shippingFee !== undefined ? storeMetaData.shippingFee : 500),
        freeShippingThreshold: Number(storeMetaData.freeShippingThreshold !== undefined ? storeMetaData.freeShippingThreshold : 15000),
        lowStockThreshold: Number(storeMetaData.lowStockThreshold !== undefined ? storeMetaData.lowStockThreshold : 5),
        orderNotifications: storeMetaData.orderNotifications !== undefined ? Boolean(storeMetaData.orderNotifications) : true,
        whatsappCheckoutEnabled: storeMetaData.whatsappCheckoutEnabled !== undefined ? Boolean(storeMetaData.whatsappCheckoutEnabled) : true,
    }));

    console.log(
        `Seeded PostgreSQL: ${categoriesData.length} categories, ${productsData.length} products, ${customersData.length} customers, ${ordersData.length} orders, 1 store_meta.`
    );
    await connection.close();
}

seed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
});
