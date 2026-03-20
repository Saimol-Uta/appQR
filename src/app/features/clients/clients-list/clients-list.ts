import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';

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

    filteredClients = computed(() => {
        const searchTerm = this.search().toLowerCase().trim();

        return this.clientes().filter(client => {
            if (!searchTerm) {
                return true;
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

            return haystack.some(value => value.includes(searchTerm));
        });
    });
}
