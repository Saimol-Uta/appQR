import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { Vehicle } from '../../../core/interfaces/vehicle.interface';
import { Client } from '../../../core/interfaces/client.interface';

@Component({
  selector: 'app-vehicles-detail',
  imports: [RouterLink, DatePipe],
  templateUrl: './vehicles-detail.html',
  styleUrl: './vehicles-detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VehiclesDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly db = inject(MockDbService);

  readonly vehicle = signal<Vehicle | undefined>(undefined);

  readonly client = computed<Client | undefined>(() => {
    const current = this.vehicle();
    if (!current) {
      return undefined;
    }

    return this.db.getClientById(current.clientId);
  });

  constructor() {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : NaN;

    if (!id || Number.isNaN(id)) {
      this.router.navigate(['/vehicles']);
      return;
    }

    const found = this.db.getVehicleById(id);
    if (!found) {
      this.router.navigate(['/vehicles']);
      return;
    }

    this.vehicle.set(found);
  }

  getCreatedByName(createdBy: number): string {
    return this.db.users().find(user => user.id === createdBy)?.fullName ?? `Usuario #${createdBy}`;
  }
}
