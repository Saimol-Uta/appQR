import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Client, ClientStatus } from '../../../core/interfaces/client.interface';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
    selector: 'app-clients-form',
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './clients-form.html',
    styleUrl: './clients-form.css',
})
export class ClientsForm {
    private fb = inject(FormBuilder);
    private db = inject(MockDbService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    private readonly clientIdParam = this.route.snapshot.paramMap.get('id');
    private readonly clientId = this.clientIdParam ? Number(this.clientIdParam) : null;
    readonly isEditMode = this.clientId !== null;

    private readonly namePattern = /^[A-Za-zÀ-ÿ\s'-]{2,60}$/;
    private readonly phonePattern = /^\d{7,10}$/;
    private readonly identificationPatternByType: Record<Client['identificationType'], RegExp> = {
        CEDULA: /^\d{10}$/,
        RUC: /^\d{13}$/,
        PASAPORTE: /^[A-Za-z0-9]{6,15}$/,
    };

    readonly form = this.fb.nonNullable.group({
        identificationType: this.fb.nonNullable.control<Client['identificationType']>('CEDULA', {
            validators: [Validators.required],
        }),
        status: this.fb.nonNullable.control<ClientStatus>('ACTIVO', {
            validators: [Validators.required],
        }),
        identification: this.fb.nonNullable.control('', {
            validators: [Validators.required],
        }),
        firstName: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.minLength(2), Validators.maxLength(60), Validators.pattern(this.namePattern)],
        }),
        lastName: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.minLength(2), Validators.maxLength(60), Validators.pattern(this.namePattern)],
        }),
        email: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.email, Validators.maxLength(120)],
        }),
        phone: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.pattern(this.phonePattern)],
        }),
        mobile: this.fb.nonNullable.control('', {
            validators: [Validators.pattern(this.phonePattern)],
        }),
        address: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(150)],
        }),
        city: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(80), Validators.pattern(/^[A-Za-zÀ-ÿ\s'-]*$/)],
        }),
        notes: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(300)],
        }),
    });

    constructor() {
        this.configureDynamicRules();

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

        this.form.patchValue({
            identificationType: found.identificationType,
            status: found.status,
            identification: found.identification,
            firstName: found.firstName,
            lastName: found.lastName,
            email: found.email,
            phone: found.phone,
            mobile: found.mobile ?? '',
            address: found.address ?? '',
            city: found.city ?? '',
            notes: found.notes ?? '',
        });
    }

    get canSave(): boolean {
        return this.form.valid;
    }

    get isCedulaType(): boolean {
        return this.form.controls.identificationType.value === 'CEDULA';
    }

    get identificationHint(): string {
        const type = this.form.controls.identificationType.value;
        if (type === 'CEDULA') {
            return 'Debe contener 10 digitos.';
        }

        if (type === 'RUC') {
            return 'Debe contener 13 digitos.';
        }

        return 'Debe contener entre 6 y 15 caracteres alfanumericos.';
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

        if (this.isEditMode && this.clientId) {
            this.db.clients.update(items =>
                items.map(client =>
                    client.id === this.clientId
                        ? {
                            ...client,
                            status: value.status,
                            identificationType: value.identificationType,
                            identification: value.identification,
                            firstName: value.firstName,
                            lastName: value.lastName,
                            fullName: `${value.firstName} ${value.lastName}`.trim(),
                            email: value.email,
                            phone: value.phone,
                            mobile: value.mobile || undefined,
                            address: value.address || undefined,
                            city: value.city || undefined,
                            notes: value.notes || undefined,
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
            status: value.status,
            identificationType: value.identificationType,
            identification: value.identification,
            firstName: value.firstName,
            lastName: value.lastName,
            email: value.email,
            phone: value.phone,
            mobile: value.mobile || undefined,
            address: value.address || undefined,
            city: value.city || undefined,
            notes: value.notes || undefined,
        });

        this.router.navigate(['/clients']);
    }

    private configureDynamicRules(): void {
        const identificationTypeControl = this.form.controls.identificationType;
        const identificationControl = this.form.controls.identification;
        const phoneControl = this.form.controls.phone;
        const mobileControl = this.form.controls.mobile;

        const applyIdentificationRules = (type: Client['identificationType']): void => {
            identificationControl.setValidators([
                Validators.required,
                Validators.pattern(this.identificationPatternByType[type]),
            ]);
            identificationControl.updateValueAndValidity({ emitEvent: false });
        };

        const toggleMobileControl = (phone: string): void => {
            if (phone.trim()) {
                mobileControl.enable({ emitEvent: false });
                return;
            }

            mobileControl.setValue('', { emitEvent: false });
            mobileControl.disable({ emitEvent: false });
            mobileControl.markAsPristine();
            mobileControl.markAsUntouched();
        };

        applyIdentificationRules(identificationTypeControl.value);
        toggleMobileControl(phoneControl.value);

        identificationTypeControl.valueChanges.subscribe(type => {
            applyIdentificationRules(type);
            this.enforceIdentificationCharacters(type);
            identificationControl.markAsUntouched();
        });

        identificationControl.valueChanges.subscribe(() => {
            this.enforceIdentificationCharacters(identificationTypeControl.value);
        });

        phoneControl.valueChanges.subscribe(value => {
            toggleMobileControl(value);
        });
    }

    private enforceIdentificationCharacters(type: Client['identificationType']): void {
        if (type !== 'CEDULA') {
            return;
        }

        const identificationControl = this.form.controls.identification;
        const currentValue = identificationControl.value;
        const digitsOnly = currentValue.replace(/\D+/g, '').slice(0, 10);
        if (digitsOnly === currentValue) {
            return;
        }

        identificationControl.setValue(digitsOnly, { emitEvent: false });
    }

    private normalizeFormValues(): void {
        const value = this.form.getRawValue();
        this.form.patchValue(
            {
                identification: this.normalizeText(value.identification, true),
                firstName: this.normalizeText(value.firstName),
                lastName: this.normalizeText(value.lastName),
                email: this.normalizeText(value.email).toLowerCase(),
                phone: this.normalizeDigits(value.phone),
                mobile: this.normalizeDigits(value.mobile),
                address: this.normalizeText(value.address),
                city: this.normalizeText(value.city),
                notes: this.normalizeText(value.notes),
            },
            { emitEvent: false }
        );
    }

    private normalizeText(value: string, uppercase = false): string {
        const normalized = value.trim().replace(/\s+/g, ' ');
        return uppercase ? normalized.toUpperCase() : normalized;
    }

    private normalizeDigits(value: string): string {
        return value.replace(/\D+/g, '');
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
