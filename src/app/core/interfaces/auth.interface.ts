export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken?: string;
  user: User;
}

export interface User {
  id: number;
  username: string;
  fullName: string;
  email: string;
  role: UserRole;
  branchId: number;
  active: boolean;
  avatar?: string;
}

export type UserRole =
  | 'ADMIN'
  | 'SUPERVISOR'
  | 'ASESOR'
  | 'RECEPCION'
  | 'GERENCIA';