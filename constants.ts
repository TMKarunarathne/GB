
import type { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Scientific Calculator X-Pro',
    price: 24.99,
    description: 'Advanced scientific calculator with over 280 functions. Perfect for students and professionals.',
    imageUrl: 'https://picsum.photos/seed/calc1/400/400',
    stock: 15,
  },
  {
    id: 2,
    name: 'Graphing Calculator G-8000',
    price: 99.99,
    description: 'High-resolution graphing calculator with a full-color display and advanced capabilities.',
    imageUrl: 'https://picsum.photos/seed/calc2/400/400',
    stock: 8,
  },
  {
    id: 3,
    name: 'Basic Pocket Calculator',
    price: 7.50,
    description: 'A reliable and easy-to-use pocket calculator for everyday calculations. Solar powered with battery backup.',
    imageUrl: 'https://picsum.photos/seed/calc3/400/400',
    stock: 32,
  },
  {
    id: 4,
    name: 'Financial Calculator F-200',
    price: 45.00,
    description: 'Specialized calculator for business professionals and students, with powerful financial functions.',
    imageUrl: 'https://picsum.photos/seed/calc4/400/400',
    stock: 12,
  },
];
