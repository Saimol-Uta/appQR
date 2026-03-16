import { CaseTracking } from '../interfaces/case-tracking.interface';

export const CASE_TRACKING: CaseTracking[] = [
  {
    id: 1,
    caseId: 1,
    previousStatusId: 1,
    newStatusId: 2,
    comment: 'Caso asignado al asesor responsable.',
    createdAt: '2026-03-04T09:00:00',
    createdBy: 2,
    visibleToCustomer: false
  },
  {
    id: 2,
    caseId: 1,
    previousStatusId: 2,
    newStatusId: 3,
    comment: 'Se inició el proceso de revisión interna.',
    createdAt: '2026-03-04T10:30:00',
    createdBy: 3,
    visibleToCustomer: true
  }
];