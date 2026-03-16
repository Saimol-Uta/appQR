export type CaseKind = 'QUEJA' | 'RECLAMO';

export interface ComplaintCase {
  id: number;
  caseNumber: string;
  kind: CaseKind;
  title: string;
  description: string;

  clientId: number;
  vehicleId?: number;

  branchId: number;
  channelId: number;
  reasonId: number;
  priorityId: number;
  statusId: number;
  assignedUserId?: number;
  areaId?: number;

  incidentDate?: string;
  registeredAt: string;
  dueDate?: string;
  closedAt?: string;

  customerResponse?: string;
  internalNotes?: string;
  solutionSummary?: string;

  createdBy: number;
  updatedBy?: number;
}