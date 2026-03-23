import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Client, ClientStatus } from '../../../core/interfaces/client.interface';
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
    status: ClientStatus = 'ACTIVO';
    identification = '';
    firstName = '';
    lastName = '';
    email = '';
    phone = '';
    mobile = '';
    address = '';
    city = '';
    notes = '';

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

        this.db.createClient({
            status: this.status,
            identificationType: this.identificationType,
            identification: this.identification.trim(),
            firstName: this.firstName.trim(),
            lastName: this.lastName.trim(),
            email: this.email.trim(),
            phone: this.phone.trim(),
            mobile: this.mobile.trim() || undefined,
            address: this.address.trim() || undefined,
            city: this.city.trim() || undefined,
            notes: this.notes.trim() || undefined,
        });

        this.router.navigate(['/clients']);
    }
}
