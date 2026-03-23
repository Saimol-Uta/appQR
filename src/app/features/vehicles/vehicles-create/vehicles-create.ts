import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
    selector: 'app-vehicles-create',
    imports: [FormsModule, RouterLink],
    templateUrl: './vehicles-create.html',
    styleUrl: './vehicles-create.css',
})
export class VehiclesCreate {
    private db = inject(MockDbService);
    private router = inject(Router);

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
}
