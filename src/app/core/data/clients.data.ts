import { Client } from '../interfaces/client.interface';

export const CLIENTS: Client[] = [
  {
    id: 1,
    identificationType: 'CEDULA',
    identification: '1801234567',
    firstName: 'Luis',
    lastName: 'Paredes',
    fullName: 'Luis Paredes',
    email: 'luis.paredes@mail.com',
    phone: '032345678',
    mobile: '0991111111',
    address: 'Ambato',
    city: 'Ambato',
    createdAt: '2026-03-01T10:00:00'
  },
  {
    id: 2,
    identificationType: 'CEDULA',
    identification: '1712345678',
    firstName: 'Andrea',
    lastName: 'Mora',
    fullName: 'Andrea Mora',
    email: 'andrea.mora@mail.com',
    phone: '022345679',
    mobile: '0992222222',
    address: 'Quito',
    city: 'Quito',
    createdAt: '2026-03-02T11:30:00'
  }
];