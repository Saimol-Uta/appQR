import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { FormsModule } from '@angular/forms';
import { ComplaintCase } from '../../../core/interfaces/case.interface';

@Component({
  selector: 'app-case-create',
  imports: [FormsModule, RouterLink],
  templateUrl: './case-create.html',
  styleUrl: './case-create.css',
})
export class CaseCreate {
db = inject(MockDbService);
  router = inject(Router);

  title = '';
  description = '';

  save(){

    const newCase: ComplaintCase = {
      id: Date.now(),
      caseNumber: 'QR-'+Date.now(),
      kind:'QUEJA',
      title:this.title,
      description:this.description,
      clientId:1,
      branchId:1,
      channelId:1,
      reasonId:1,
      priorityId:2,
      statusId:1,
      registeredAt:new Date().toISOString(),
      createdBy:1
    };

    this.db.cases.update(cases => [...cases,newCase]);

    this.router.navigate(['/cases']);

  }
}
