
import React, { useState, useEffect } from 'react';
import { getAppointments, getClients, getServices, getStaff } from '../services/api';
import { Appointment, Client, Service, Staff } from '../types';
import { formatDate, formatDateTime } from '../utils/helpers';
import Card from '../components/ui/Card';

const CalendarDay: React.FC<{ day: number; isToday: boolean; appointments: Appointment[]; onClick: () => void }> = ({ day, isToday, appointments, onClick }) => {
  return (
    <div 
        className={`border border-gray-200 p-2 h-32 flex flex-col cursor-pointer hover:bg-rose-50 transition-colors ${isToday ? 'bg-rose-100' : 'bg-white'}`}
        onClick={onClick}
    >
      <span className={`font-semibold ${isToday ? 'text-primary' : 'text-gray-700'}`}>{day}</span>
      <div className="mt-1 space-y-1 overflow-y-auto">
        {appointments.map(apt => (
          <div key={apt.id} className="text-xs bg-primary text-white rounded px-1 truncate">
            {apt.start.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} - Cliente {apt.clientId.slice(-2)}
          </div>
        ))}
      </div>
    </div>
  );
};

const AppointmentsPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [selectedDateAppointments, setSelectedDateAppointments] = useState<Appointment[]>([]);
    
    useEffect(() => {
        const fetchAppointments = async () => {
            const data = await getAppointments();
            setAppointments(data);
            setSelectedDateAppointments(data.filter(a => a.start.toDateString() === new Date().toDateString()));
        };
        fetchAppointments();
    }, []);

    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDayOfWeek = startOfMonth.getDay(); // 0 = Sunday, 1 = Monday, ...
    const daysInMonth = endOfMonth.getDate();

    const calendarDays = [];
    for (let i = 0; i < startDayOfWeek; i++) {
        calendarDays.push(<div key={`empty-start-${i}`} className="border border-gray-200 bg-gray-50"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        const isToday = date.toDateString() === new Date().toDateString();
        const dayAppointments = appointments.filter(apt => apt.start.toDateString() === date.toDateString());
        
        calendarDays.push(
            <CalendarDay 
                key={day} 
                day={day} 
                isToday={isToday}
                appointments={dayAppointments}
                onClick={() => setSelectedDateAppointments(dayAppointments)}
            />
        );
    }
    
    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Agenda</h1>
                <button className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-accent focus:outline-none">
                    Novo Agendamento
                </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                        <button onClick={prevMonth} className="p-2 rounded-full hover:bg-gray-100">&lt;</button>
                        <h2 className="text-xl font-semibold">{currentDate.toLocaleString('pt-BR', { month: 'long', year: 'numeric' })}</h2>
                        <button onClick={nextMonth} className="p-2 rounded-full hover:bg-gray-100">&gt;</button>
                    </div>
                    <div className="grid grid-cols-7 gap-px bg-gray-200">
                        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                            <div key={day} className="text-center font-medium text-sm py-2 bg-white">{day}</div>
                        ))}
                        {calendarDays}
                    </div>
                </Card>
                <Card title={`Compromissos do dia`}>
                    {selectedDateAppointments.length > 0 ? (
                        <div className="space-y-3">
                        {selectedDateAppointments.sort((a,b) => a.start.getTime() - b.start.getTime()).map(apt => (
                            <div key={apt.id} className="p-3 bg-rose-50 border-l-4 border-primary rounded">
                                <p className="font-semibold">{formatDateTime(apt.start)}</p>
                                <p className="text-sm">Cliente ID: {apt.clientId}</p>
                                <p className="text-sm">Serviço ID: {apt.serviceId}</p>
                                <p className="text-sm">Profissional ID: {apt.staffId}</p>
                            </div>
                        ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">Nenhum agendamento para este dia.</p>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default AppointmentsPage;
