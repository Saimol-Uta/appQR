import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { MainLayout } from './layout/main-layout/main-layout';
import { CaseCreate } from './features/cases/case-create/case-create';
import { CaseList } from './features/cases/case-list/case-list';
import { authGuard } from './core/guards/auth.guard';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { CaseDetail } from './features/cases/case-detail/case-detail';
import { ClientsList } from './features/clients/clients-list/clients-list';
import { ClientsCreat } from './features/clients/clients-creat/clients-creat';
import { ClientsDetail } from './features/clients/clients-detail/clients-detail';

export const routes: Routes = [
    {
        path: 'login',
        component: Login
    },

    {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                component: Dashboard
            },

            /* rutas de casos */

            {
                path: 'cases',
                component: CaseList
            },
            {
                path: 'cases/create',
                component: CaseCreate
            },
            {
                path: 'cases/:id',
                component: CaseDetail
            },
            {
                path: 'clients',
                component: ClientsList
            },
            {
                path: 'clients/create',
                component: ClientsCreat
            },
            {
                path: 'clients/:id',
                component: ClientsDetail
            }

        ]
    },

    {
        // el path '**' es un comodín que coincide con cualquier ruta no definida,
        // redirigiendo al usuario a la página principal o a una página de error personalizada.
        path: '**',
        redirectTo: ''
    }

];
