export interface CaseTracking {
  id: number;
  caseId: number;
  previousStatusId?: number;
  newStatusId: number;
  comment: string;
  createdAt: string;
  createdBy: number;
  visibleToCustomer: boolean;
}