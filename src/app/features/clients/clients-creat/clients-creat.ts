import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Client } from '../../../core/interfaces/client.interface';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
    selector: 'app-clients-creat',
    imports: [FormsModule, RouterLink],
    templateUrl: './clients-creat.html',
    styleUrl: './clients-creat.css',
})
export class ClientsCreat {
    private db = inject(MockDbService);
    private router = inject(Router);

    identificationType: Client['identificationType'] = 'CEDULA';
    identification = '';
    firstName = '';
    lastName = '';
    email = '';
    phone = '';
    mobile = '';
    address = '';
    city = '';
    notes = '';

    get fullName(): string {
        return `${this.firstName} ${this.lastName}`.trim();
    }

    get canSave(): boolean {
        return Boolean(
            this.identification.trim() &&
            this.firstName.trim() &&
            this.lastName.trim() &&
            this.email.trim()
        );
    }

    save(): void {
        if (!this.canSave) {
            return;
        }

        const newClient: Client = {
            id: Date.now(),
            identificationType: this.identificationType,
            identification: this.identification.trim(),
            firstName: this.firstName.trim(),
            lastName: this.lastName.trim(),
            fullName: this.fullName,
            email: this.email.trim(),
            phone: this.phone.trim(),
            mobile: this.mobile.trim() || undefined,
            address: this.address.trim() || undefined,
            city: this.city.trim() || undefined,
            notes: this.notes.trim() || undefined,
            createdAt: new Date().toISOString(),
        };

        this.db.clients.update(clients => [...clients, newClient]);
        this.router.navigate(['/clients']);
    }
}
