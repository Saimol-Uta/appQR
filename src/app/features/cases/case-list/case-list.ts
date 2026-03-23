import { Component, computed, inject, signal } from '@angular/core';
import { MockDbService } from '../../../core/services/mock-db.service';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { getPriorityLabel, getStatusLabel } from '../utils/case-ui.utils';
import { ComplaintCase } from '../../../core/interfaces/case.interface';
import { TableAction, TableColumn, TableComponent } from '../../../shared/ui/table/table';

@Component({
    selector: 'app-case-list',
    imports: [RouterLink, FormsModule, TableComponent],
    templateUrl: './case-list.html',
    styleUrl: './case-list.css',
})
export class CaseList {
    db = inject(MockDbService);

    statusLabel = getStatusLabel
    priorityLabel = getPriorityLabel

    cases = this.db.cases;
    clientes = this.db.clients;
    search = signal('');
    statusFilter = signal('');
    priorityFilter = signal('');
    filteredCases = computed(() => {
        const searchTerm = this.search().toLowerCase().trim();
        const status = this.statusFilter();
        const priority = this.priorityFilter();
        return this.cases().filter(item => {
            const client = this.clientes().find(c => c.id === item.clientId);
            const matchesSearch = !searchTerm ||
                item.caseNumber.toLowerCase().includes(searchTerm) ||
                item.title.toLowerCase().includes(searchTerm) ||
                item.description.toLowerCase().includes(searchTerm) ||
                client?.fullName.toLowerCase().includes(searchTerm);

            const matchesStatus = !status || String(item.statusId) === status;
            const matchesPriority = !priority || String(item.priorityId) === priority;
            return matchesSearch && matchesStatus && matchesPriority;
        })
    });

    readonly tableColumns = computed<readonly TableColumn<ComplaintCase>[]>(() => [
        {
            id: 'caseNumber',
            header: 'Número',
            field: 'caseNumber',
            cellClass: 'text-sm font-bold font-mono tracking-wide text-text-primary',
        },
        {
            id: 'title',
            header: 'Título',
            field: 'title',
            cellClass: 'max-w-[220px] truncate text-sm text-text-primary',
        },
        {
            id: 'client',
            header: 'Cliente',
            value: (row) => this.getClientName(row.clientId),
            cellClass: 'text-sm text-text-secondary',
        },
        {
            id: 'priority',
            header: 'Prioridad',
            dotBadge: {
                text: (row) => this.priorityLabel(row.priorityId),
                className: (row) =>
                    row.priorityId === 4 ? 'bg-error-bg text-error' :
                    row.priorityId === 3 ? 'bg-warning-bg text-warning' :
                    row.priorityId === 2 ? 'bg-info-bg text-info' :
                    'bg-surface-alt text-text-secondary',
                dotClassName: (row) =>
                    row.priorityId === 4 ? 'bg-error' :
                    row.priorityId === 3 ? 'bg-warning' :
                    row.priorityId === 2 ? 'bg-info' : 'bg-text-muted',
            },
        },
        {
            id: 'status',
            header: 'Estado',
            dotBadge: {
                text: (row) => this.statusLabel(row.statusId),
                className: (row) =>
                    row.statusId >= 5 ? 'bg-success-bg text-success' :
                    row.statusId >= 3 ? 'bg-warning-bg text-warning' :
                    'bg-info-bg text-info',
                dotClassName: (row) =>
                    row.statusId >= 5 ? 'bg-success' :
                    row.statusId >= 3 ? 'bg-warning' :
                    'bg-info',
            },
        },
    ]);

    readonly trackCaseById = (_index: number, row: ComplaintCase): number => row.id;

    readonly tableActions: readonly TableAction<ComplaintCase>[] = [
        {
            id: 'view',
            label: 'Ver',
            icon: 'view',
            routerLink: (row) => ['/cases', row.id],
            ariaLabel: (row) => `Ver detalle del caso ${row.caseNumber}`,
        },
        {
            id: 'edit',
            label: 'Editar',
            icon: 'edit',
            routerLink: (row) => ['/cases', row.id, 'edit'],
            ariaLabel: (row) => `Editar caso ${row.caseNumber}`,
        },
    ];

    getClientName(clientId: number): string {
        return this.clientes().find(c => c.id === clientId)?.fullName || 'N/A';
    }
}