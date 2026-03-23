import { Component, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { MockDbService } from '../../../core/services/mock-db.service';
import { Client, ClientStatus } from '../../../core/interfaces/client.interface';

@Component({
    selector: 'app-clients-detail',
    imports: [CommonModule, RouterLink, DatePipe],
    templateUrl: './clients-detail.html',
    styleUrl: './clients-detail.css',
})
export class ClientsDetail {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private db = inject(MockDbService);

    client = signal<Client | undefined>(undefined);

    constructor() {
        effect(() => {
            const idParam = this.route.snapshot.paramMap.get('id');
            const id = idParam ? Number(idParam) : NaN;

            if (!id || Number.isNaN(id)) {
                this.router.navigate(['/clients']);
                return;
            }

            const found = this.db.getClientById(id);
            if (!found) {
                this.router.navigate(['/clients']);
                return;
            }

            this.client.set(found);
        });
    }

    get initials(): string {
        const c = this.client();
        if (!c) return '';
        const parts = `${c.firstName} ${c.lastName}`.trim().split(' ');
        return parts.map(p => p.charAt(0).toUpperCase()).slice(0, 2).join('');
    }

    getCreatedByName(createdBy: number): string {
        return this.db.users().find(user => user.id === createdBy)?.fullName ?? `Usuario #${createdBy}`;
    }

    getStatusLabel(status: ClientStatus): string {
        if (status === 'ACTIVO') {
            return 'Activo';
        }

        if (status === 'INACTIVO') {
            return 'Inactivo';
        }

        return 'Suspendido';
    }

    getStatusClass(status: ClientStatus): string {
        if (status === 'ACTIVO') {
            return 'bg-success-bg text-success';
        }

        if (status === 'INACTIVO') {
            return 'bg-warning-bg text-warning';
        }

        return 'bg-error-bg text-error';
    }
}
