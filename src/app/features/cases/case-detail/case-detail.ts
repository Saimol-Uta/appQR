import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MockDbService } from '../../../core/services/mock-db.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-case-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './case-detail.html',
  styleUrl: './case-detail.css'
})
export class CaseDetail {
  private route = inject(ActivatedRoute);
  private db = inject(MockDbService);
  private auth = inject(AuthService);

  caseId = Number(this.route.snapshot.paramMap.get('id'));

  caseItem = computed(() => this.db.getCaseById(this.caseId));
  client = computed(() => {
    const item = this.caseItem();
    return item ? this.db.getClientById(item.clientId) : null;
  });
  vehicle = computed(() => {
    const item = this.caseItem();
    return item?.vehicleId ? this.db.getVehicleById(item.vehicleId) : null;
  });
  tracking = computed(() =>
    this.db.caseTracking().filter(t => t.caseId === this.caseId)
  );

  assignedUserId: number | null = null;
  trackingComment = '';

  users = computed(() =>
    this.db.users().filter(u => ['ASESOR', 'SUPERVISOR'].includes(u.role))
  );

  ngOnInit(): void {
    const item = this.caseItem();
    this.assignedUserId = item?.assignedUserId ?? null;
  }

  assignCase(): void {
    if (!this.assignedUserId) return;

    const assignedUserId: number = this.assignedUserId;

    this.db.cases.update(items =>
      items.map(c =>
        c.id === this.caseId
          ? { ...c, assignedUserId, statusId: 2 }
          : c
      )
    );

    this.db.caseTracking.update(items => [
      ...items,
      {
        id: Date.now(),
        caseId: this.caseId,
        previousStatusId: this.caseItem()?.statusId,
        newStatusId: 2,
        comment: 'Caso asignado a responsable.',
        createdAt: new Date().toISOString(),
        createdBy: this.auth.user()?.id ?? 0,
        visibleToCustomer: false
      }
    ]);
  }

  addTracking(): void {
    if (!this.trackingComment.trim()) return;

    const current = this.caseItem();
    if (!current) return;

    this.db.caseTracking.update(items => [
      ...items,
      {
        id: Date.now(),
        caseId: this.caseId,
        previousStatusId: current.statusId,
        newStatusId: current.statusId,
        comment: this.trackingComment,
        createdAt: new Date().toISOString(),
        createdBy: this.auth.user()?.id ?? 0,
        visibleToCustomer: true
      }
    ]);

    this.trackingComment = '';
  }
}