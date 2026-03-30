import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
  selector: 'app-vehicles-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './vehicles-form.html',
  styleUrl: './vehicles-form.css',
})
export class VehiclesForm {
  private db = inject(MockDbService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private readonly vehicleIdParam = this.route.snapshot.paramMap.get('id');
  private readonly vehicleId = this.vehicleIdParam ? Number(this.vehicleIdParam) : null;
  readonly isEditMode = this.vehicleId !== null;

  plate = '';
  vin = '';
  brand = '';
  model = '';
  year = new Date().getFullYear();
  color = '';
  engineNumber = '';
  chassisNumber = '';
  mileage = 0;
  clientId = '';

  maxYear = new Date().getFullYear() + 1;

  clients = computed(() => this.db.clients().filter(client => client.status === 'ACTIVO'));

  constructor() {
    if (!this.isEditMode) {
      return;
    }

    if (!this.vehicleId || Number.isNaN(this.vehicleId)) {
      this.router.navigate(['/vehicles']);
      return;
    }

    const found = this.db.getVehicleById(this.vehicleId);
    if (!found) {
      this.router.navigate(['/vehicles']);
      return;
    }

    this.plate = found.plate;
    this.vin = found.vin ?? '';
    this.brand = found.brand;
    this.model = found.model;
    this.year = found.year;
    this.color = found.color ?? '';
    this.engineNumber = found.engineNumber ?? '';
    this.chassisNumber = found.chassisNumber ?? '';
    this.mileage = found.mileage ?? 0;
    this.clientId = String(found.clientId);
  }

  get canSave(): boolean {
    return Boolean(
      this.plate.trim() &&
      this.brand.trim() &&
      this.model.trim() &&
      this.clientId &&
      this.year >= 1900 &&
      this.year <= this.maxYear
    );
  }

  save(): void {
    if (!this.canSave) {
      return;
    }

    if (this.isEditMode && this.vehicleId) {
      this.db.vehicles.update(items =>
        items.map(vehicle =>
          vehicle.id === this.vehicleId
            ? {
                ...vehicle,
                plate: this.plate.trim().toUpperCase(),
                vin: this.vin.trim() || undefined,
                brand: this.brand.trim(),
                model: this.model.trim(),
                year: this.year,
                color: this.color.trim() || undefined,
                engineNumber: this.engineNumber.trim() || undefined,
                chassisNumber: this.chassisNumber.trim() || undefined,
                mileage: this.mileage > 0 ? this.mileage : undefined,
                clientId: Number(this.clientId),
                updatedAt: new Date().toISOString(),
                updatedBy: this.getCurrentUserId(),
              }
            : vehicle
        )
      );

      this.router.navigate(['/vehicles', this.vehicleId]);
      return;
    }

    this.db.createVehicle({
      plate: this.plate.trim().toUpperCase(),
      vin: this.vin.trim() || undefined,
      brand: this.brand.trim(),
      model: this.model.trim(),
      year: this.year,
      color: this.color.trim() || undefined,
      engineNumber: this.engineNumber.trim() || undefined,
      chassisNumber: this.chassisNumber.trim() || undefined,
      mileage: this.mileage > 0 ? this.mileage : undefined,
      clientId: Number(this.clientId)
    });

    this.router.navigate(['/vehicles']);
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
