import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
    selector: 'app-vehicles-form',
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './vehicles-form.html',
    styleUrl: './vehicles-form.css',
})
export class VehiclesForm {
    private fb = inject(FormBuilder);
    private db = inject(MockDbService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    private readonly vehicleIdParam = this.route.snapshot.paramMap.get('id');
    private readonly vehicleId = this.vehicleIdParam ? Number(this.vehicleIdParam) : null;
    readonly isEditMode = this.vehicleId !== null;

    readonly currentYear = new Date().getFullYear();
    maxYear = new Date().getFullYear() + 1;

    private readonly platePattern = /^[A-Za-z]{3}-?\d{3,4}$/;
    private readonly vinPattern = /^[A-HJ-NPR-Z0-9]{11,17}$/;
    private readonly textPattern = /^[A-Za-zÀ-ÿ0-9\s.-]{2,60}$/;

    readonly form = this.fb.nonNullable.group({
        plate: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.pattern(this.platePattern)],
        }),
        vin: this.fb.nonNullable.control('', {
            validators: [Validators.pattern(this.vinPattern)],
        }),
        brand: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.minLength(2), Validators.maxLength(60), Validators.pattern(this.textPattern)],
        }),
        model: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.minLength(2), Validators.maxLength(60), Validators.pattern(this.textPattern)],
        }),
        year: this.fb.nonNullable.control(this.currentYear, {
            validators: [Validators.required, Validators.min(1900), Validators.max(this.maxYear)],
        }),
        color: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(40), Validators.pattern(/^[A-Za-zÀ-ÿ\s-]*$/)],
        }),
        engineNumber: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(40), Validators.pattern(/^[A-Za-z0-9-]*$/)],
        }),
        chassisNumber: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(40), Validators.pattern(/^[A-Za-z0-9-]*$/)],
        }),
        mileage: this.fb.nonNullable.control(0, {
            validators: [Validators.min(0), Validators.max(2000000)],
        }),
        clientId: this.fb.nonNullable.control(0, {
            validators: [Validators.required, Validators.min(1)],
        }),
    });

    clients = computed(() => this.db.clients().filter(client => client.status === 'ACTIVO'));

    constructor() {
        this.configureDynamicRules();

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

        this.form.patchValue({
            plate: found.plate,
            vin: found.vin ?? '',
            brand: found.brand,
            model: found.model,
            year: found.year,
            color: found.color ?? '',
            engineNumber: found.engineNumber ?? '',
            chassisNumber: found.chassisNumber ?? '',
            mileage: found.mileage ?? 0,
            clientId: found.clientId,
        });
    }

    get canSave(): boolean {
        return this.form.valid;
    }

    isInvalid(controlName: keyof typeof this.form.controls, error?: string): boolean {
        const control = this.form.controls[controlName];
        if (!(control.touched || control.dirty)) {
            return false;
        }

        return error ? control.hasError(error) : control.invalid;
    }

    save(): void {
        this.form.markAllAsTouched();
        if (!this.form.valid) {
            return;
        }

        this.normalizeFormValues();
        const value = this.form.getRawValue();

        if (this.isEditMode && this.vehicleId) {
            this.db.vehicles.update(items =>
                items.map(vehicle =>
                    vehicle.id === this.vehicleId
                        ? {
                            ...vehicle,
                            plate: value.plate,
                            vin: value.vin || undefined,
                            brand: value.brand,
                            model: value.model,
                            year: value.year,
                            color: value.color || undefined,
                            engineNumber: value.engineNumber || undefined,
                            chassisNumber: value.chassisNumber || undefined,
                            mileage: value.mileage > 0 ? value.mileage : undefined,
                            clientId: value.clientId,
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
            plate: value.plate,
            vin: value.vin || undefined,
            brand: value.brand,
            model: value.model,
            year: value.year,
            color: value.color || undefined,
            engineNumber: value.engineNumber || undefined,
            chassisNumber: value.chassisNumber || undefined,
            mileage: value.mileage > 0 ? value.mileage : undefined,
            clientId: value.clientId,
        });

        this.router.navigate(['/vehicles']);
    }

    private configureDynamicRules(): void {
        const clientIdControl = this.form.controls.clientId;
        const mileageControl = this.form.controls.mileage;

        const toggleMileageControl = (clientId: number): void => {
            if (clientId > 0) {
                mileageControl.enable({ emitEvent: false });
                return;
            }

            mileageControl.setValue(0, { emitEvent: false });
            mileageControl.disable({ emitEvent: false });
            mileageControl.markAsPristine();
            mileageControl.markAsUntouched();
        };

        toggleMileageControl(clientIdControl.value);
        clientIdControl.valueChanges.subscribe(clientId => {
            toggleMileageControl(clientId);
        });
    }

    private normalizeFormValues(): void {
        const value = this.form.getRawValue();
        this.form.patchValue(
            {
                plate: this.normalizeText(value.plate, true),
                vin: this.normalizeText(value.vin, true),
                brand: this.normalizeText(value.brand),
                model: this.normalizeText(value.model),
                color: this.normalizeText(value.color),
                engineNumber: this.normalizeText(value.engineNumber, true),
                chassisNumber: this.normalizeText(value.chassisNumber, true),
            },
            { emitEvent: false }
        );
    }

    private normalizeText(value: string, uppercase = false): string {
        const normalized = value.trim().replace(/\s+/g, ' ');
        return uppercase ? normalized.toUpperCase() : normalized;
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
