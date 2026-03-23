import { computed, Injectable, signal } from '@angular/core';

export interface SessionUser {
    id: number;
    username: string;
    fullname: string;
    role: 'ADMIN' | 'SUPERVISOR' | 'ASESOR' | 'RECEPCION' | 'GERENCIA';
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    // el readonly es para que no se pueda modificar el valor de la clave, solo se puede usar para acceder a ella
    private readonly storageKey = 'user';

    user = signal<SessionUser | null>(this.readUserFromStorage());

    // el computed es para crear una propiedad que se actualiza automáticamente cuando cambia el valor de la señal, en este caso, isAuthenticated se actualiza cuando cambia el valor de user
    isAuthenticated = computed(() => this.user()?.role ?? null);
    userRole = computed(() => this.user()?.role ?? null);
    login(username: string, password: string) {

        const mockUsers: Array<SessionUser & { password: string }> = [
            {
                id: 1,
                username: 'admin',
                fullname: 'Administrador',
                role: 'ADMIN',
                password: '123456'
            },
            {
                id: 2,
                username: 'supervisor',
                fullname: 'Supervisor',
                role: 'SUPERVISOR',
                password: '123456'
            },
            {
                id: 3,
                username: 'asesor',
                fullname: 'Asesor',
                role: 'ASESOR',
                password: '123456'
            },
            {
                id: 4,
                username: 'recepcion',
                fullname: 'Recepcion',
                role: 'RECEPCION',
                password: '123456'
            },
            {
                id: 5,
                username: 'gerencia',
                fullname: 'Gerencia',
                role: 'GERENCIA',
                password: '123456'
            }
        ];

        const found = mockUsers.find(user => user.username === username && user.password === password);

        if (!found) return false;

        const sessionUser: SessionUser = {
            id: found.id,
            username: found.username,
            fullname: found.fullname,
            role: found.role
        };

        this.user.set(sessionUser);
        localStorage.setItem(this.storageKey, JSON.stringify(sessionUser));

        return true;
    }

    logout() {
        this.user.set(null);
        localStorage.removeItem(this.storageKey);
    }

    isLogged() {
        return !!localStorage.getItem(this.storageKey);
    }

    readUserFromStorage() {
        const raw = localStorage.getItem(this.storageKey);
        if (!raw) return null;

        try {
            return JSON.parse(raw) as SessionUser;
        } catch (e) {
            console.error('Valio carpeta ;-;', e);
            return null;
        }
    }

    hasRole(roles: string[]): boolean {
        const userRole = this.user()?.role;
        if (!userRole) return false;

        return roles.includes(userRole);
    }
}