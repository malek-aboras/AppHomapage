import type { ProductArea } from '../types/data';

export const PRODUCT_AREAS: ProductArea[] = [
  { id: 'pa1', name: 'Authentication', color: '#6366f1', ownerId: 'u3' },
  { id: 'pa2', name: 'Payments', color: '#10b981', ownerId: 'u3' },
  { id: 'pa3', name: 'Dashboard', color: '#f59e0b', ownerId: 'u4' },
  { id: 'pa4', name: 'Mobile App', color: '#0ea5e9', ownerId: 'u2' },
  { id: 'pa5', name: 'API / Integrations', color: '#8b5cf6', ownerId: 'u5' },
];

export const getAreaById = (id: string) => PRODUCT_AREAS.find(a => a.id === id);
