import { v4 as uuid } from 'uuid';

export const DashboardMenu = [
  {
    id: uuid(),
    title: 'Overview',
    icon: 'home',
    link: '/admin',
  },
  {
    id: uuid(),
    title: 'E-COMMERCE',
    grouptitle: true,
  },
  {
    id: uuid(),
    title: 'Products',
    icon: 'package',
    link: '/admin/ecommerce/products',
  },
  {
    id: uuid(),
    title: 'Categories',
    icon: 'grid',
    link: '/admin/ecommerce/categories',
  },
  {
    id: uuid(),
    title: 'Orders',
    icon: 'shopping-bag',
    link: '/admin/ecommerce/orders',
  },
  {
    id: uuid(),
    title: 'Customers',
    icon: 'users',
    link: '/admin/ecommerce/customers',
  },
  {
    id: uuid(),
    title: 'STOREFRONT',
    grouptitle: true,
  },
  {
    id: uuid(),
    title: 'Store Settings',
    icon: 'settings',
    link: '/admin/ecommerce/settings',
  },
  {
    id: uuid(),
    title: 'View Storefront',
    icon: 'external-link',
    link: '/',
  },
];

export default DashboardMenu;
