export interface CaseFormValue {
  title: string;
  description: string;
  kind: 'QUEJA' | 'RECLAMO';
  clientId: number | null;
  vehicleId: number | null;
  branchId: number | null;
  channelId: number | null;
  reasonId: number | null;
  priorityId: number | null;
}