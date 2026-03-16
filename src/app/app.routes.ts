import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { MainLayout } from './layout/main-layout/main-layout';
import { CaseCreate } from './features/cases/case-create/case-create';
import { CaseList } from './features/cases/case-list/case-list';
import { authGuard } from './core/guards/auth.guard';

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
                redirectTo: 'cases',
                pathMatch: 'full'
            },
            {
                path: 'cases',
                component: CaseList
            },
            {
                path: 'cases/create',
                component: CaseCreate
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
