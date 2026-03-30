import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    AbstractControl,
    FormBuilder,
    ReactiveFormsModule,
    ValidationErrors,
    Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { MockDbService } from '../../../core/services/mock-db.service';
import { AuthService } from '../../../core/services/auth.service';
import { ComplaintCase } from '../../../core/interfaces/case.interface';
import { AuditLog } from '../../../core/interfaces/audit-log.interface';

import { CHANNELS, CASE_STATUSES, PRIORITIES, AREAS, COMPLAINT_REASONS } from '../../../core/data/catalogs.data';

@Component({
    selector: 'app-case-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './case-form.html',
    styleUrl: './case-form.css'
})
export class CaseForm {
    private fb = inject(FormBuilder);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private db = inject(MockDbService);
    private auth = inject(AuthService);

    readonly caseIdParam = this.route.snapshot.paramMap.get('id');
    readonly caseId = this.caseIdParam ? Number(this.caseIdParam) : null;
    readonly isEditMode = this.caseId !== null;

    readonly currentCase = computed(() =>
        this.caseId !== null ? this.db.getCaseById(this.caseId) : undefined
    );

    readonly clients = this.db.clients;
    readonly vehicles = this.db.vehicles;
    readonly users = computed(() =>
        this.db.users().filter(u => ['ASESOR', 'SUPERVISOR'].includes(u.role))
    );

    readonly channels = CHANNELS;
    readonly statuses = CASE_STATUSES;
    readonly priorities = PRIORITIES;
    readonly areas = AREAS;
    readonly reasons = COMPLAINT_REASONS;

    private readonly dueDateAfterIncidentValidator = (group: AbstractControl): ValidationErrors | null => {
        const incidentDate = group.get('incidentDate')?.value as string | null;
        const dueDate = group.get('dueDate')?.value as string | null;

        if (!incidentDate || !dueDate) {
            return null;
        }

        const incident = new Date(incidentDate);
        const due = new Date(dueDate);
        if (Number.isNaN(incident.getTime()) || Number.isNaN(due.getTime())) {
            return null;
        }

        return due >= incident ? null : { dueDateBeforeIncident: true };
    };

    form = this.fb.nonNullable.group({
        kind: this.fb.nonNullable.control<'QUEJA' | 'RECLAMO'>('QUEJA', {
            validators: [Validators.required]
        }),
        title: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.minLength(5), Validators.maxLength(120)]
        }),
        description: this.fb.nonNullable.control('', {
            validators: [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]
        }),
        clientId: this.fb.nonNullable.control(0, {
            validators: [Validators.required, Validators.min(1)]
        }),
        vehicleId: this.fb.control<number | null>(null, {
            validators: [Validators.min(1)]
        }),
        branchId: this.fb.nonNullable.control(1, {
            validators: [Validators.required, Validators.min(1)]
        }),
        channelId: this.fb.nonNullable.control(1, {
            validators: [Validators.required, Validators.min(1)]
        }),
        reasonId: this.fb.nonNullable.control(1, {
            validators: [Validators.required, Validators.min(1)]
        }),
        priorityId: this.fb.nonNullable.control(2, {
            validators: [Validators.required, Validators.min(1)]
        }),
        statusId: this.fb.nonNullable.control(1, {
            validators: [Validators.required, Validators.min(1)]
        }),
        assignedUserId: this.fb.control<number | null>(null),
        areaId: this.fb.control<number | null>(null),
        incidentDate: this.fb.control<string | null>(null),
        dueDate: this.fb.control<string | null>(null),
        customerResponse: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(1000)]
        }),
        internalNotes: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(1000)]
        }),
        solutionSummary: this.fb.nonNullable.control('', {
            validators: [Validators.maxLength(1000)]
        })
    }, {
        validators: [this.dueDateAfterIncidentValidator]
    });

    constructor() {
        this.configureDynamicRules();
    }

    ngOnInit(): void {
        if (!this.isEditMode) return;

        const item = this.currentCase();
        if (!item) {
            this.router.navigate(['/cases']);
            return;
        }

        this.form.patchValue({
            kind: item.kind,
            title: item.title,
            description: item.description,
            clientId: item.clientId,
            vehicleId: item.vehicleId ?? null,
            branchId: item.branchId,
            channelId: item.channelId,
            reasonId: item.reasonId,
            priorityId: item.priorityId,
            statusId: item.statusId,
            assignedUserId: item.assignedUserId ?? null,
            areaId: item.areaId ?? null,
            incidentDate: item.incidentDate ?? null,
            dueDate: item.dueDate ?? null,
            customerResponse: item.customerResponse ?? '',
            internalNotes: item.internalNotes ?? '',
            solutionSummary: item.solutionSummary ?? ''
        });

        this.syncVehicleControlState(this.form.controls.clientId.value);
        this.syncDueDateControlState(this.form.controls.incidentDate.value);
    }

    get vehiclesByClient() {
        const clientId = Number(this.form.controls.clientId.value);
        return this.vehicles().filter(v => v.clientId === clientId);
    }

    isInvalid(controlName: keyof typeof this.form.controls, error?: string): boolean {
        const control = this.form.controls[controlName];
        if (!(control.touched || control.dirty)) {
            return false;
        }

        return error ? control.hasError(error) : control.invalid;
    }

    save(): void {
        this.normalizeFormValues();
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        if (this.isEditMode) {
            this.updateCase();
        } else {
            this.createCase();
        }
    }

    private createCase(): void {
        const value = this.form.getRawValue();

        const newCase: ComplaintCase = {
            id: Date.now(),
            caseNumber: this.generateCaseNumber(),
            kind: value.kind,
            title: value.title,
            description: value.description,
            clientId: value.clientId,
            vehicleId: value.vehicleId ?? undefined,
            branchId: value.branchId,
            channelId: value.channelId,
            reasonId: value.reasonId,
            priorityId: value.priorityId,
            statusId: value.statusId,
            assignedUserId: value.assignedUserId ?? undefined,
            areaId: value.areaId ?? undefined,
            incidentDate: value.incidentDate ?? undefined,
            registeredAt: new Date().toISOString(),
            dueDate: value.dueDate ?? undefined,
            customerResponse: value.customerResponse || undefined,
            internalNotes: value.internalNotes || undefined,
            solutionSummary: value.solutionSummary || undefined,
            createdBy: this.auth.user()?.id ?? 0
        };

        this.db.cases.update(items => [...items, newCase]);

        const log: AuditLog = {
            id: Date.now() + 1,
            entity: 'CASE',
            entityId: newCase.id,
            action: 'CREATE',
            description: 'Caso creado',
            after: JSON.stringify(newCase),
            createdAt: new Date().toISOString(),
            createdBy: this.auth.user()?.id ?? 0
        };

        this.db.auditLogs.update(items => [...items, log]);

        this.router.navigate(['/cases', newCase.id]);
    }

    private updateCase(): void {
        const current = this.currentCase();
        if (!current || this.caseId === null) return;

        const value = this.form.getRawValue();
        const before = { ...current };

        this.db.cases.update(items =>
            items.map(item =>
                item.id === this.caseId
                    ? {
                        ...item,
                        kind: value.kind,
                        title: value.title,
                        description: value.description,
                        clientId: value.clientId,
                        vehicleId: value.vehicleId ?? undefined,
                        branchId: value.branchId,
                        channelId: value.channelId,
                        reasonId: value.reasonId,
                        priorityId: value.priorityId,
                        statusId: value.statusId,
                        assignedUserId: value.assignedUserId ?? undefined,
                        areaId: value.areaId ?? undefined,
                        incidentDate: value.incidentDate ?? undefined,
                        dueDate: value.dueDate ?? undefined,
                        customerResponse: value.customerResponse || undefined,
                        internalNotes: value.internalNotes || undefined,
                        solutionSummary: value.solutionSummary || undefined,
                        updatedBy: this.auth.user()?.id ?? 0
                    }
                    : item
            )
        );

        const after = this.db.getCaseById(this.caseId);

        const log: AuditLog = {
            id: Date.now() + 2,
            entity: 'CASE',
            entityId: this.caseId,
            action: 'UPDATE',
            description: 'Caso actualizado',
            before: JSON.stringify(before),
            after: JSON.stringify(after),
            createdAt: new Date().toISOString(),
            createdBy: this.auth.user()?.id ?? 0
        };

        this.db.auditLogs.update(items => [...items, log]);

        this.router.navigate(['/cases', this.caseId]);
    }

    private configureDynamicRules(): void {
        const clientControl = this.form.controls.clientId;
        const vehicleControl = this.form.controls.vehicleId;
        const incidentDateControl = this.form.controls.incidentDate;
        const dueDateControl = this.form.controls.dueDate;

        this.syncVehicleControlState(clientControl.value);
        this.syncDueDateControlState(incidentDateControl.value);

        clientControl.valueChanges.subscribe(clientId => {
            this.syncVehicleControlState(clientId);
            const selectedVehicleId = vehicleControl.value;
            if (!selectedVehicleId) {
                return;
            }

            const vehicleExists = this.vehicles().some(vehicle => vehicle.id === selectedVehicleId && vehicle.clientId === clientId);
            if (!vehicleExists) {
                vehicleControl.setValue(null);
            }
        });

        incidentDateControl.valueChanges.subscribe(date => {
            this.syncDueDateControlState(date);
            dueDateControl.updateValueAndValidity({ emitEvent: false });
            this.form.updateValueAndValidity({ emitEvent: false });
        });
    }

    private syncVehicleControlState(clientId: number): void {
        const vehicleControl = this.form.controls.vehicleId;
        if (clientId > 0) {
            vehicleControl.enable({ emitEvent: false });
            return;
        }

        vehicleControl.setValue(null, { emitEvent: false });
        vehicleControl.disable({ emitEvent: false });
        vehicleControl.markAsPristine();
        vehicleControl.markAsUntouched();
    }

    private syncDueDateControlState(incidentDate: string | null): void {
        const dueDateControl = this.form.controls.dueDate;
        if (incidentDate) {
            dueDateControl.enable({ emitEvent: false });
            return;
        }

        dueDateControl.setValue(null, { emitEvent: false });
        dueDateControl.disable({ emitEvent: false });
        dueDateControl.markAsPristine();
        dueDateControl.markAsUntouched();
    }

    private normalizeFormValues(): void {
        const value = this.form.getRawValue();
        this.form.patchValue(
            {
                title: this.normalizeText(value.title),
                description: this.normalizeText(value.description),
                customerResponse: this.normalizeText(value.customerResponse),
                internalNotes: this.normalizeText(value.internalNotes),
                solutionSummary: this.normalizeText(value.solutionSummary)
            },
            { emitEvent: false }
        );
    }

    private normalizeText(value: string): string {
        return value.trim().replace(/\s+/g, ' ');
    }

    private generateCaseNumber(): string {
        const date = new Date();
        const year = date.getFullYear();
        const sequence = this.db.cases().length + 1;
        return `QR-${year}-${String(sequence).padStart(4, '0')}`;
    }
}