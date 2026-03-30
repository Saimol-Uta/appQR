import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { ClientStatus } from '../../../core/interfaces/client.interface';
import { Vehicle } from '../../../core/interfaces/vehicle.interface';
import { TableAction, TableColumn, TableComponent } from '../../../shared/ui/table/table';

@Component({
    selector: 'app-vehicles-list',
    imports: [RouterLink, FormsModule, TableComponent],
    templateUrl: './vehicles-list.html',
    styleUrl: './vehicles-list.css',
})
export class VehiclesList {
    private db = inject(MockDbService);

    vehicles = this.db.vehicles;
    clients = this.db.clients;

    search = signal('');
    clientFilter = signal('');

    filteredVehicles = computed(() => {
        const searchTerm = this.search().toLowerCase().trim();
        const selectedClient = this.clientFilter();

        return this.vehicles().filter(vehicle => {
            const client = this.clients().find(item => item.id === vehicle.clientId);
            const matchesClient = !selectedClient || String(vehicle.clientId) === selectedClient;

            if (!matchesClient) {
                return false;
            }

            if (!searchTerm) {
                return true;
            }

            const haystack = [
                vehicle.plate,
                vehicle.brand,
                vehicle.model,
                vehicle.vin,
                vehicle.color,
                client?.fullName,
                client?.identification,
            ]
                .filter(Boolean)
                .map(value => value!.toLowerCase());

            return haystack.some(value => value.includes(searchTerm));
        });
    });

    readonly tableColumns = computed<readonly TableColumn<Vehicle>[]>(() => [
        {
            id: 'plate',
            header: 'Placa',
            field: 'plate',
            cellClass: 'text-sm font-semibold font-mono tracking-wide text-text-primary',
        },
        {
            id: 'brandModel',
            header: 'Marca y modelo',
            titleSubtitle: {
                title: (row) => `${row.brand} ${row.model}`,
                subtitle: (row) => `VIN: ${row.vin || 'N/A'}`,
            },
        },
        {
            id: 'client',
            header: 'Cliente',
            value: (row) => this.getClientName(row.clientId),
            cellClass: 'text-sm text-text-secondary',
        },
        {
            id: 'clientStatus',
            header: 'Estado cliente',
            badge: {
                text: (row) => this.getClientStatusLabel(this.getClientStatus(row.clientId)),
                className: (row) => this.getClientStatusClass(this.getClientStatus(row.clientId)),
            },
        },
        {
            id: 'year',
            header: 'Anio',
            field: 'year',
            cellClass: 'text-sm text-text-secondary',
        },
        {
            id: 'mileage',
            header: 'Kilometraje',
            value: (row) => row.mileage ?? 'N/A',
            cellClass: 'text-sm text-text-secondary',
        },
    ]);

    readonly tableActions: readonly TableAction<Vehicle>[] = [
        {
            id: 'view',
            label: 'Ver',
            icon: 'view',
            routerLink: (row) => ['/vehicles', row.id],
            ariaLabel: (row) => `Ver detalle del vehiculo ${row.plate}`,
        },
        {
            id: 'edit',
            label: 'Editar',
            icon: 'edit',
            routerLink: (row) => ['/vehicles', row.id, 'edit'],
            ariaLabel: (row) => `Editar vehiculo ${row.plate}`,
        },

    ];

    readonly trackVehicleById = (_index: number, row: Vehicle): number => row.id;

    getClientName(clientId: number): string {
        return this.clients().find(client => client.id === clientId)?.fullName ?? 'Cliente no encontrado';
    }

    getClientStatus(clientId: number): ClientStatus | null {
        return this.clients().find(client => client.id === clientId)?.status ?? null;
    }

    getClientStatusLabel(status: ClientStatus | null): string {
        if (status === 'ACTIVO') {
            return 'Activo';
        }

        if (status === 'INACTIVO') {
            return 'Inactivo';
        }

        if (status === 'SUSPENDIDO') {
            return 'Suspendido';
        }

        return 'N/A';
    }

    getClientStatusClass(status: ClientStatus | null): string {
        if (status === 'ACTIVO') {
            return 'bg-success-bg text-success';
        }

        if (status === 'INACTIVO') {
            return 'bg-warning-bg text-warning';
        }

        if (status === 'SUSPENDIDO') {
            return 'bg-error-bg text-error';
        }

        return 'bg-surface-alt text-text-muted';
    }
}
