import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuItem } from '../../core/interfaces/menu.interface';
import { AuthService } from '../../core/services/auth.service';




@Component({
    selector: 'app-sidebar',
    imports: [RouterLink],
    templateUrl: './sidebar.html',
    styleUrl: './sidebar.css',
})
export class Sidebar {

    private auth = inject(AuthService);

    menu: MenuItem[] = [
        {
            label: 'Dashboard',
            route: '/dashboard',
            roles: ['ADMIN', 'SUPERVISOR', 'ASESOR', 'RECEPCION', 'GERENCIA']
        },
        {
            label: 'Quejas y Reclamos',
            route: '/cases',
            roles: ['SUPERVISOR', 'ADMIN', 'ASESOR', 'RECEPCION']
        },
        {
            label: 'Clientes',
            route: '/clients',
            roles: ['ADMIN', 'RECEPCION']
        },

        {
            label: 'Vehículos',
            route: '/vehicles',
            roles: ['ADMIN', 'RECEPCION']
        },
        {
            label: 'Reportes',
            route: '/reports',
            roles: ['SUPERVISOR', 'ADMIN', 'GERENCIA']
        }
    ];
    visibleMenu = computed(() =>
        this.menu.filter(item => this.auth.hasRole(item.roles))
    )

    currentUser = this.auth.user;

}       
