
import { Client, Staff, Service, Appointment, Transaction, UserRole } from '../types';

// MOCK DATABASE DATA
const mockClients: Client[] = [
    { id: 'cli1', name: 'Juliana Paes', phone: '(11) 98765-4321', email: 'juliana@email.com' },
    { id: 'cli2', name: 'Marina Ruy Barbosa', phone: '(21) 91234-5678', email: 'marina@email.com' },
    { id: 'cli3', name: 'Bruna Marquezine', phone: '(31) 95555-4444' },
];

const mockStaff: Staff[] = [
    { id: 'staff1', name: 'Beatriz Manicure', role: UserRole.MANICURE, commission: 50, phone: '(11) 91111-2222', email: 'bia@glamour.com', status: 'ativo' },
    { id: 'staff2', name: 'Daniela Designer', role: UserRole.MANICURE, commission: 60, phone: '(11) 93333-4444', email: 'dani@glamour.com', status: 'ativo' },
];

const mockServices: Service[] = [
    { id: 'serv1', name: 'Manicure Tradicional', duration: 45, price: 30, defaultCommission: 50 },
    { id: 'serv2', name: 'Pedicure Tradicional', duration: 60, price: 40, defaultCommission: 50 },
    { id: 'serv3', name: 'Alongamento de Fibra', duration: 180, price: 250, defaultCommission: 60 },
];

const mockAppointments: Appointment[] = Array.from({ length: 15 }).map((_, i) => {
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() + (i % 5 - 2), 9 + (i % 8), (i % 2) * 30);
    const service = mockServices[i % mockServices.length];
    return {
        id: `apt${i}`,
        start,
        end: new Date(start.getTime() + service.duration * 60000),
        clientId: mockClients[i % mockClients.length].id,
        serviceId: service.id,
        staffId: mockStaff[i % mockStaff.length].id,
        price: service.price,
        status: i % 4 === 0 ? 'concluído' : 'agendado'
    };
});

const mockTransactions: Transaction[] = [
    { id: 'trans1', type: 'entrada', description: 'Atendimento - Juliana Paes', amount: 30, date: new Date() },
    { id: 'trans2', type: 'saida', description: 'Aluguel', amount: 1500, category: 'Fixo', date: new Date(new Date().setDate(1)) },
    { id: 'trans3', type: 'saida', description: 'Compra de Esmaltes', amount: 250, category: 'Materiais', date: new Date(new Date().setDate(5)) },
];


// --- MOCK API FUNCTIONS ---
// This function simulates a delay for network requests
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));


// Supabase Mocks
export const getClients = async (): Promise<Client[]> => {
    await sleep(500);
    console.log('[API MOCK] Fetching clients...');
    return mockClients;
};

export const getStaff = async (): Promise<Staff[]> => {
    await sleep(500);
    console.log('[API MOCK] Fetching staff...');
    return mockStaff;
};

export const getServices = async (): Promise<Service[]> => {
    await sleep(500);
    console.log('[API MOCK] Fetching services...');
    return mockServices;
};

export const getAppointments = async (): Promise<Appointment[]> => {
    await sleep(800);
    console.log('[API MOCK] Fetching appointments...');
    return mockAppointments;
};

export const getTransactions = async (): Promise<Transaction[]> => {
    await sleep(600);
    console.log('[API MOCK] Fetching transactions...');
    return mockTransactions;
};

export const addAppointment = async (appointment: Omit<Appointment, 'id'>): Promise<Appointment> => {
    await sleep(1000);
    const newAppointment: Appointment = { ...appointment, id: `apt${Date.now()}` };
    mockAppointments.push(newAppointment);
    console.log('[API MOCK] Added appointment:', newAppointment);
    // Simulate Google Calendar and n8n integrations
    syncToGoogleCalendar(newAppointment);
    sendN8nNotification('confirm', newAppointment);
    return newAppointment;
};

// Google Calendar Mocks
export const syncToGoogleCalendar = async (appointment: Appointment) => {
    await sleep(300);
    console.log(`[GCAL MOCK] Syncing appointment ${appointment.id} to Google Calendar.`);
    // Here you would use the Google Calendar API
};

// n8n Webhook Mocks
export const sendN8nNotification = async (type: 'confirm' | 'reminder' | 'cancel', appointment: Appointment) => {
    await sleep(300);
    const client = mockClients.find(c => c.id === appointment.clientId);
    const payload = {
        type,
        clientName: client?.name,
        clientPhone: client?.phone,
        appointmentDate: appointment.start.toLocaleString('pt-BR'),
    };
    console.log(`[N8N MOCK] Sending webhook to /api/notifications with payload:`, payload);
    // Here you would make an HTTP POST request to your n8n webhook URL
};
