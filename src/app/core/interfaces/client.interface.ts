export interface Client {
    id: number;
    status: ClientStatus;
    identificationType: IdentificationType;
    identification: string;
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    phone: string;
    mobile?: string;
    address?: string;
    city?: string;
    notes?: string;
    createdAt: string;
    createdBy: number;
    updatedBy?: number;
    updatedAt?: string;
}

export type IdentificationType = 'CEDULA' | 'RUC' | 'PASAPORTE';
export type ClientStatus = 'ACTIVO' | 'INACTIVO' | 'SUSPENDIDO';