import { User } from '../interfaces/auth.interface';

export const USERS: User[] = [
  {
    id: 1,
    username: 'admin',
    fullName: 'Administrador General',
    email: 'admin@concesionario.com',
    role: 'ADMIN',
    branchId: 1,
    active: true
  },
  {
    id: 2,
    username: 'supervisor1',
    fullName: 'María López',
    email: 'maria.lopez@concesionario.com',
    role: 'SUPERVISOR',
    branchId: 1,
    active: true
  },
  {
    id: 3,
    username: 'asesor1',
    fullName: 'Carlos Andrade',
    email: 'carlos.andrade@concesionario.com',
    role: 'ASESOR',
    branchId: 2,
    active: true
  },
  {
    id: 4,
    username: 'recepcion1',
    fullName: 'Ana Torres',
    email: 'ana.torres@concesionario.com',
    role: 'RECEPCION',
    branchId: 1,
    active: true
  }
];