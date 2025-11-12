
export enum UserRole {
  ADMIN = 'Administradora',
  MANICURE = 'Manicure',
  RECEPTIONIST = 'Recepcionista',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  birthDate?: string;
}

export interface Staff {
  id: string;
  name: string;
  role: UserRole;
  commission: number; // Percentage
  phone: string;
  email: string;
  status: 'ativo' | 'inativo';
}

export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  cost: number;
  price: number;
}

export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
  defaultCommission: number; // Percentage
}

export interface Appointment {
  id: string;
  googleEventId?: string;
  start: Date;
  end: Date;
  clientId: string;
  serviceId: string;
  staffId: string;
  price: number;
  status: 'agendado' | 'concluído' | 'cancelado';
}

export interface Transaction {
    id: string;
    type: 'entrada' | 'saida';
    description: string;
    amount: number;
    category?: string;
    date: Date;
}
