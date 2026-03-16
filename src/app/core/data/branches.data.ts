import { Branch } from '../interfaces/branch.interface';

export const BRANCHES: Branch[] = [
  {
    id: 1,
    code: 'MAT',
    name: 'Sucursal Matriz',
    city: 'Quito',
    address: 'Av. Principal y Calle 10',
    phone: '022000001',
    active: true
  },
  {
    id: 2,
    code: 'AMB',
    name: 'Sucursal Ambato',
    city: 'Ambato',
    address: 'Av. Cevallos y Bolívar',
    phone: '032000002',
    active: true
  },
  {
    id: 3,
    code: 'RBA',
    name: 'Sucursal Riobamba',
    city: 'Riobamba',
    address: 'Av. Daniel León Borja',
    phone: '032000003',
    active: true
  }
];