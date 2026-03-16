import { Component, inject } from '@angular/core';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
  selector: 'app-case-list',
  imports: [],
  templateUrl: './case-list.html',
  styleUrl: './case-list.css',
})
export class CaseList {
  db = inject(MockDbService);
  cases = this.db.cases;
}
