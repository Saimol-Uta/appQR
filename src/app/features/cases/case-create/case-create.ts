import { Component } from '@angular/core';
import { CaseForm } from '../case-form/case-form';

@Component({
  selector: 'app-case-create',
  imports: [CaseForm],
  templateUrl: './case-create.html',
  styleUrl: './case-create.css',
})
export class CaseCreate {}
