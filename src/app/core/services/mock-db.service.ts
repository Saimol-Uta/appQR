import { Injectable, signal } from '@angular/core';
import { USERS } from '../data/users.data';
import { CLIENTS } from '../data/clients.data';
import { VEHICLES } from '../data/vehicles.data';
import { CASES } from '../data/cases.data';
import { CASE_TRACKING } from '../data/case-tracking.data';

@Injectable({
  providedIn: 'root'
})
export class MockDbService {
  users = signal([...USERS]);
  clients = signal([...CLIENTS]);
  vehicles = signal([...VEHICLES]);
  cases = signal([...CASES]);
  caseTracking = signal([...CASE_TRACKING]);

  getCaseById(id: number) {
    return this.cases().find(c => c.id === id);
  }

  getClientById(id: number) {
    return this.clients().find(c => c.id === id);
  }

  getVehicleById(id: number) {
    return this.vehicles().find(v => v.id === id);
  }
}