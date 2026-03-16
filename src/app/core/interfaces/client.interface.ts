export interface Client {
  id: number;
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
  updatedAt?: string;
}

export type IdentificationType = 'CEDULA' | 'RUC' | 'PASAPORTE';