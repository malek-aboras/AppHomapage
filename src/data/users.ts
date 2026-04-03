import type { User } from '../types/data';

export const USERS: User[] = [
  {
    id: 'u1',
    name: 'Sara Mitchell',
    email: 'sara.mitchell@company.com',
    role: 'cs',
    initials: 'SM',
    color: '#6366f1',
  },
  {
    id: 'u2',
    name: 'Omar AL-Khatib',
    email: 'omar.khatib@company.com',
    role: 'cs',
    initials: 'OK',
    color: '#0ea5e9',
  },
  {
    id: 'u3',
    name: 'Priya Nair',
    email: 'priya.nair@company.com',
    role: 'po',
    initials: 'PN',
    color: '#10b981',
  },
  {
    id: 'u4',
    name: 'Malik Emre',
    email: 'malik.emre@company.com',
    role: 'admin',
    initials: 'ME',
    color: '#f59e0b',
  },
  {
    id: 'u5',
    name: 'Chen Wei',
    email: 'chen.wei@company.com',
    role: 'dev',
    initials: 'CW',
    color: '#8b5cf6',
  },
];

export const getUserById = (id: string) => USERS.find(u => u.id === id);
