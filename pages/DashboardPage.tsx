
import React from 'react';
import Card from '../components/ui/Card';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line
} from 'recharts';
import { formatCurrency, formatDate } from '../utils/helpers';
import { getAppointments, getClients, getTransactions } from '../services/api';
import { Appointment } from '../types';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <Card>
    <div className="flex items-center">
      <div className="p-3 rounded-full bg-rose-100 text-primary mr-4">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  </Card>
);

const DashboardPage: React.FC = () => {
    // In a real app, this data would come from hooks like `useSWR` or `react-query`
    const [stats, setStats] = React.useState({ revenue: 0, appointments: 0, newClients: 0 });
    const [appointments, setAppointments] = React.useState<Appointment[]>([]);

    React.useEffect(() => {
        const fetchData = async () => {
            const transactions = await getTransactions();
            const revenue = transactions.filter(t => t.type === 'entrada').reduce((sum, t) => sum + t.amount, 0);
            
            const fetchedAppointments = await getAppointments();
            const todayAppointments = fetchedAppointments.filter(a => formatDate(a.start) === formatDate(new Date()));
            
            const clients = await getClients();

            setStats({
                revenue,
                appointments: todayAppointments.length,
                newClients: clients.length,
            });

            setAppointments(fetchedAppointments.filter(a => a.start >= new Date()).sort((a,b) => a.start.getTime() - b.start.getTime()).slice(0, 5));
        };
        fetchData();
    }, []);

  const chartData = [
    { name: 'Jan', faturamento: 4000 },
    { name: 'Fev', faturamento: 3000 },
    { name: 'Mar', faturamento: 5000 },
    { name: 'Abr', faturamento: 4500 },
    { name: 'Mai', faturamento: 6000 },
    { name: 'Jun', faturamento: 5800 },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <StatCard 
          title="Faturamento do Mês" 
          value={formatCurrency(stats.revenue)}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>}
        />
        <StatCard 
          title="Atendimentos Hoje" 
          value={stats.appointments.toString()}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
        />
        <StatCard 
          title="Total de Clientes" 
          value={stats.newClients.toString()}
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.084-1.28-.24-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.084-1.28.24-1.857m10 0a5 5 0 00-9.52 0m9.52 0a5 5 0 01-9.52 0M7 16a5 5 0 0110 0" /></svg>}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Evolução do Faturamento (Últimos 6 meses)" className="lg:col-span-2">
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis tickFormatter={(value) => formatCurrency(Number(value))}/>
                  <Tooltip formatter={(value) => formatCurrency(Number(value))}/>
                  <Legend />
                  <Line type="monotone" dataKey="faturamento" stroke="#E11D48" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
        </Card>

        <Card title="Próximos Agendamentos">
            <div className="space-y-4">
                {appointments.map(apt => (
                    <div key={apt.id} className="flex items-center justify-between p-3 bg-rose-50 rounded-lg">
                        <div>
                            <p className="font-semibold text-gray-800">{apt.start.toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}</p>
                            <p className="text-sm text-gray-500">{formatDate(apt.start)}</p>
                        </div>
                        {/* In a real app, you'd fetch the client's name from their ID */}
                        <p className="text-sm font-medium text-accent">Cliente ID: {apt.clientId.substring(0,4)}</p>
                    </div>
                ))}
            </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
