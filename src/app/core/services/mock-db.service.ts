import { Injectable, signal } from '@angular/core';
import { USERS } from '../data/users.data';
import { CLIENTS } from '../data/clients.data';
import { VEHICLES } from '../data/vehicles.data';
import { CASES } from '../data/cases.data';
import { CASE_TRACKING } from '../data/case-tracking.data';
import { Client } from '../interfaces/client.interface';
import { Vehicle } from '../interfaces/vehicle.interface';
import { AUDIT_LOGS } from '../data/audit-logs.data';

type CreateClientInput = Omit<Client, 'id' | 'fullName' | 'createdAt' | 'createdBy' | 'updatedAt' | 'updatedBy'>;
type CreateVehicleInput = Omit<Vehicle, 'id' | 'createdAt' | 'createdBy' | 'updatedAt' | 'updatedBy'>;

@Injectable({
    providedIn: 'root'
})
export class MockDbService {
    users = signal([...USERS]);
    clients = signal([...CLIENTS]);
    vehicles = signal([...VEHICLES]);
    cases = signal([...CASES]);
    caseTracking = signal([...CASE_TRACKING]);
    auditLogs = signal([...AUDIT_LOGS]);

    getCaseById(id: number) {
        return this.cases().find(c => c.id === id);
    }

    getClientById(id: number) {
        return this.clients().find(c => c.id === id);
    }

    getVehicleById(id: number) {
        return this.vehicles().find(v => v.id === id);
    }

    createClient(input: CreateClientInput): Client {
        const now = new Date().toISOString();
        const newClient: Client = {
            ...input,
            id: Date.now(),
            fullName: `${input.firstName} ${input.lastName}`.trim(),
            createdAt: now,
            createdBy: this.getCurrentUserId()
        };

        this.clients.update(items => [...items, newClient]);
        return newClient;
    }

    createVehicle(input: CreateVehicleInput): Vehicle {
        const now = new Date().toISOString();
        const newVehicle: Vehicle = {
            ...input,
            id: Date.now(),
            createdAt: now,
            createdBy: this.getCurrentUserId()
        };

        this.vehicles.update(items => [...items, newVehicle]);
        return newVehicle;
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