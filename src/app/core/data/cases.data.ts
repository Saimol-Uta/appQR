import { ComplaintCase } from '../interfaces/case.interface';

export const CASES: ComplaintCase[] = [
  {
    id: 1,
    caseNumber: 'QR-2026-0001',
    kind: 'QUEJA',
    title: 'Demora en entrega del vehículo',
    description: 'El cliente indica que la entrega del vehículo se realizó fuera de la fecha acordada.',
    clientId: 1,
    vehicleId: 1,
    branchId: 2,
    channelId: 4,
    reasonId: 2,
    priorityId: 2,
    statusId: 3,
    assignedUserId: 3,
    areaId: 1,
    incidentDate: '2026-03-03',
    registeredAt: '2026-03-04T08:30:00',
    dueDate: '2026-03-08T17:00:00',
    createdBy: 4
  },
  {
    id: 2,
    caseNumber: 'QR-2026-0002',
    kind: 'RECLAMO',
    title: 'Falla en garantía del sistema eléctrico',
    description: 'El cliente reporta una falla recurrente en el sistema eléctrico del vehículo.',
    clientId: 2,
    vehicleId: 2,
    branchId: 1,
    channelId: 2,
    reasonId: 4,
    priorityId: 4,
    statusId: 2,
    assignedUserId: 2,
    areaId: 3,
    incidentDate: '2026-03-05',
    registeredAt: '2026-03-05T14:15:00',
    dueDate: '2026-03-07T17:00:00',
    createdBy: 1
  }
];