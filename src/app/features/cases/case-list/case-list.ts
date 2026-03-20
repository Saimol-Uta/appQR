import { Component, computed, inject, signal } from '@angular/core';
import { MockDbService } from '../../../core/services/mock-db.service';
import { RouterLink } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { getPriorityClass, getPriorityLabel, getStatusLabel, getStatusVariant } from '../utils/case-ui.utils';

@Component({
    selector: 'app-case-list',
    imports: [RouterLink, FormsModule],
    templateUrl: './case-list.html',
    styleUrl: './case-list.css',
})
export class CaseList {
    db = inject(MockDbService);

    statusLabel = getStatusLabel
    statusVariant = getStatusVariant
    priorityLabel = getPriorityLabel
    priorityClass = getPriorityClass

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

    getClientName(clientId: number): string {
        return this.clientes().find(c => c.id === clientId)?.fullName || 'N/A';
    }
}