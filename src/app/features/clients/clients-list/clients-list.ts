import { Component, TemplateRef, computed, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { Client, ClientStatus } from '../../../core/interfaces/client.interface';
import { TableAction, TableCellContext, TableColumn, TableComponent } from '../../../shared/ui/table/table';

@Component({
    selector: 'app-clients-list',
    imports: [RouterLink, FormsModule, TableComponent],
    templateUrl: './clients-list.html',
    styleUrl: './clients-list.css',
})
export class ClientsList {

    db = inject(MockDbService);

    clientes = this.db.clients;
    search = signal('');
    statusFilter = signal('');

    readonly identificationTemplate = viewChild<TemplateRef<TableCellContext<Client>>>('identificationTemplate');
    readonly statusTemplate = viewChild<TemplateRef<TableCellContext<Client>>>('statusTemplate');
    readonly cityTemplate = viewChild<TemplateRef<TableCellContext<Client>>>('cityTemplate');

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

    readonly tableColumns = computed<readonly TableColumn<Client>[]>(() => [
        {
            id: 'identification',
            header: 'Cedula',
            template: this.identificationTemplate() ?? null,
        },
        {
            id: 'fullName',
            header: 'Nombre completo',
            field: 'fullName',
            cellClass: 'max-w-56 truncate text-sm text-text-primary',
        },
        {
            id: 'email',
            header: 'Correo electronico',
            field: 'email',
            cellClass: 'text-sm text-text-secondary',
        },
        {
            id: 'phone',
            header: 'Telefono',
            value: (row) => row.mobile || row.phone || '—',
            cellClass: 'text-sm text-text-secondary',
        },
        {
            id: 'address',
            header: 'Direccion',
            value: (row) => row.address || '—',
            cellClass: 'text-sm text-text-secondary',
        },
        {
            id: 'status',
            header: 'Estado',
            template: this.statusTemplate() ?? null,
        },
        {
            id: 'city',
            header: 'Ciudad',
            template: this.cityTemplate() ?? null,
        },
    ]);

    readonly tableActions: readonly TableAction<Client>[] = [
        {
            id: 'view',
            label: 'Ver',
            icon: 'view',
            routerLink: (row) => ['/clients', row.id],
            ariaLabel: (row) => `Ver detalle del cliente ${row.fullName}`,
        },
        {
            id: 'edit',
            label: 'Editar',
            icon: 'edit',
            routerLink: (row) => ['/clients', row.id, 'edit'],
            ariaLabel: (row) => `Editar cliente ${row.fullName}`,
        },
    ];

    readonly trackClientById = (_index: number, row: Client): number => row.id;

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
