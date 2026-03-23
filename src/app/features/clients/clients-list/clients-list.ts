import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { ClientStatus } from '../../../core/interfaces/client.interface';

@Component({
    selector: 'app-clients-list',
    imports: [RouterLink, FormsModule],
    templateUrl: './clients-list.html',
    styleUrl: './clients-list.css',
})
export class ClientsList {

    db = inject(MockDbService);

    clientes = this.db.clients;
    search = signal('');
    statusFilter = signal('');

    statusLabelMap: Record<ClientStatus, string> = {
        ACTIVO: 'Activo',
        INACTIVO: 'Inactivo',
        SUSPENDIDO: 'Suspendido'
    };

    filteredClients = computed(() => {
        const searchTerm = this.search().toLowerCase().trim();
        const status = this.statusFilter();

        return this.clientes().filter(client => {
            const matchesStatus = !status || client.status === status;

            if (!searchTerm) {
                return matchesStatus;
            }

            const haystack = [
                client.identification,
                client.email,
                client.firstName,
                client.lastName,
                client.fullName,
                client.phone,
                client.mobile,
                client.city,
                client.address,
            ]
                .filter(Boolean)
                .map(value => value!.toLowerCase());

            return matchesStatus && haystack.some(value => value.includes(searchTerm));
        });
    });

    getStatusLabel(status: ClientStatus): string {
        return this.statusLabelMap[status];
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
