import { MenuItem } from '../interfaces/menu.interface';

export const MENU_ITEMS: MenuItem[] = [
    {
        id: 1,
        label: 'Dashboard',
        icon: 'dashboard',
        route: '/dashboard',
        roles: ['ADMIN', 'SUPERVISOR', 'ASESOR', 'RECEPCION', 'GERENCIA']
    },
    {
        id: 2,
        label: 'Clientes',
        icon: 'people',
        route: '/clients',
        roles: ['ADMIN', 'SUPERVISOR', 'ASESOR', 'RECEPCION']
    },
    {
        id: 3,
        label: 'Vehículos',
        icon: 'directions_car',
        route: '/vehicles',
        roles: ['ADMIN', 'SUPERVISOR', 'ASESOR', 'RECEPCION']
    },
    {
        id: 4,
        label: 'Quejas y Reclamos',
        icon: 'report_problem',
        route: '/cases',
        roles: ['ADMIN', 'SUPERVISOR', 'ASESOR', 'RECEPCION']
    },
    {
        id: 5,
        label: 'Reportes',
        icon: 'bar_chart',
        route: '/reports',
        roles: ['ADMIN', 'SUPERVISOR', 'GERENCIA']
    },
    {
        id: 6,
        label: 'Configuración',
        icon: 'settings',
        route: '/settings',
        roles: ['ADMIN']
    }
];