export interface AuditLog {
  id: number;
  entity: 'CASE' | 'CLIENT' | 'VEHICLE' | 'USER';
  entityId: number;
  action: 'CREATE' | 'UPDATE' | 'ASSIGN' | 'CLOSE' | 'DELETE';
  description: string;
  before?: string;
  after?: string;
  createdAt: string;
  createdBy: number;
}