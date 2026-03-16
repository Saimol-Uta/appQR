import {
  Area,
  CaseStatus,
  CaseType,
  Channel,
  ComplaintReason,
  Priority
} from '../interfaces/catalog.interface';

export const CHANNELS: Channel[] = [
  { id: 1, code: 'TEL', name: 'Teléfono', active: true },
  { id: 2, code: 'EMAIL', name: 'Correo electrónico', active: true },
  { id: 3, code: 'SOCIAL', name: 'Redes sociales', active: true },
  { id: 4, code: 'PRES', name: 'Presencial', active: true },
  { id: 5, code: 'WEB', name: 'Formulario web', active: true }
];

export const CASE_TYPES: CaseType[] = [
  { id: 1, code: 'QUEJA', name: 'Queja', active: true },
  { id: 2, code: 'RECLAMO', name: 'Reclamo', active: true }
];

export const CASE_STATUSES: CaseStatus[] = [
  { id: 1, code: 'REG', name: 'Registrado', active: true },
  { id: 2, code: 'ASIG', name: 'Asignado', active: true },
  { id: 3, code: 'PROC', name: 'En proceso', active: true },
  { id: 4, code: 'PCLI', name: 'Pendiente cliente', active: true },
  { id: 5, code: 'RES', name: 'Resuelto', active: true },
  { id: 6, code: 'CER', name: 'Cerrado', active: true },
  { id: 7, code: 'ANU', name: 'Anulado', active: true }
];

export const PRIORITIES: Priority[] = [
  { id: 1, code: 'LOW', name: 'Baja', active: true },
  { id: 2, code: 'MED', name: 'Media', active: true },
  { id: 3, code: 'HIGH', name: 'Alta', active: true },
  { id: 4, code: 'URG', name: 'Urgente', active: true }
];

export const AREAS: Area[] = [
  { id: 1, code: 'VENTAS', name: 'Ventas', active: true },
  { id: 2, code: 'POSTV', name: 'Postventa', active: true },
  { id: 3, code: 'TALLER', name: 'Taller', active: true },
  { id: 4, code: 'ADMIN', name: 'Administración', active: true },
  { id: 5, code: 'CALIDAD', name: 'Calidad', active: true }
];

export const COMPLAINT_REASONS: ComplaintReason[] = [
  { id: 1, code: 'ATENC', name: 'Mala atención al cliente', active: true },
  { id: 2, code: 'DEMORA', name: 'Demora en entrega', active: true },
  { id: 3, code: 'FACT', name: 'Problemas de facturación', active: true },
  { id: 4, code: 'GARAN', name: 'Garantía', active: true },
  { id: 5, code: 'CALID', name: 'Calidad del vehículo', active: true },
  { id: 6, code: 'SERV', name: 'Servicio técnico', active: true }
];