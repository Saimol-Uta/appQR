import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Client, ClientStatus } from '../../../core/interfaces/client.interface';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
  selector: 'app-clients-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './clients-form.html',
  styleUrl: './clients-form.css',
})
export class ClientsForm {
  private db = inject(MockDbService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private readonly clientIdParam = this.route.snapshot.paramMap.get('id');
  private readonly clientId = this.clientIdParam ? Number(this.clientIdParam) : null;
  readonly isEditMode = this.clientId !== null;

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

  constructor() {
    if (!this.isEditMode) {
      return;
    }

    if (!this.clientId || Number.isNaN(this.clientId)) {
      this.router.navigate(['/clients']);
      return;
    }

    const found = this.db.getClientById(this.clientId);
    if (!found) {
      this.router.navigate(['/clients']);
      return;
    }

    this.identificationType = found.identificationType;
    this.status = found.status;
    this.identification = found.identification;
    this.firstName = found.firstName;
    this.lastName = found.lastName;
    this.email = found.email;
    this.phone = found.phone;
    this.mobile = found.mobile ?? '';
    this.address = found.address ?? '';
    this.city = found.city ?? '';
    this.notes = found.notes ?? '';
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

    if (this.isEditMode && this.clientId) {
      this.db.clients.update(items =>
        items.map(client =>
          client.id === this.clientId
            ? {
                ...client,
                status: this.status,
                identificationType: this.identificationType,
                identification: this.identification.trim(),
                firstName: this.firstName.trim(),
                lastName: this.lastName.trim(),
                fullName: `${this.firstName} ${this.lastName}`.trim(),
                email: this.email.trim(),
                phone: this.phone.trim(),
                mobile: this.mobile.trim() || undefined,
                address: this.address.trim() || undefined,
                city: this.city.trim() || undefined,
                notes: this.notes.trim() || undefined,
                updatedBy: this.getCurrentUserId(),
                updatedAt: new Date().toISOString(),
              }
            : client
        )
      );

      this.router.navigate(['/clients', this.clientId]);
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

  private getCurrentUserId(): number {
    const raw = localStorage.getItem('user');
    if (!raw) {
      return 0;
    }

    try {
      const parsed = JSON.parse(raw) as { id?: number };
      return parsed.id ?? 0;
    } catch {
      return 0;
    }
  }
}
