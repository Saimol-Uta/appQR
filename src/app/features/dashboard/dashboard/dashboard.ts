import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private db = inject(MockDbService);

  cases = this.db.cases;
  users = this.db.users;
  clients = this.db.clients;

  totalCases = computed(() => this.cases().length);
  openCases = computed(() =>
    this.cases().filter(c => [1, 2, 3, 4].includes(c.statusId)).length
  );
  closedCases = computed(() =>
    this.cases().filter(c => [5, 6].includes(c.statusId)).length
  );
  highPriorityCases = computed(() =>
    this.cases().filter(c => [3, 4].includes(c.priorityId)).length
  );

  recentCases = computed(() =>
    [...this.cases()]
      .sort((a, b) => b.id - a.id)
      .slice(0, 5)
  );
}