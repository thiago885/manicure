
import React from 'react';
import Card from '../components/ui/Card';

const SettingsPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Configurações</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Configurações Gerais">
          <form className="space-y-4">
            <div>
              <label htmlFor="salonName" className="block text-sm font-medium text-gray-700">Nome do Salão</label>
              <input type="text" id="salonName" defaultValue="Glamour Nails" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <div>
              <label htmlFor="defaultCommission" className="block text-sm font-medium text-gray-700">Comissão Padrão (%)</label>
              <input type="number" id="defaultCommission" defaultValue="50" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
             <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-accent">
                Salvar Alterações
            </button>
          </form>
        </Card>
        <Card title="Integrações">
            <div className="space-y-4">
                <div>
                    <h4 className="font-semibold">Google Calendar</h4>
                    <p className="text-sm text-gray-600 mb-2">Sincronize agendamentos com sua conta Google.</p>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                        Conectar com Google
                    </button>
                </div>
                 <div>
                    <h4 className="font-semibold">N8N Webhook (WhatsApp)</h4>
                    <p className="text-sm text-gray-600">URL para notificações:</p>
                    <input type="text" readOnly value="/api/notifications" className="mt-1 block w-full bg-gray-100 px-3 py-2 border border-gray-300 rounded-md shadow-sm sm:text-sm" />
                </div>
            </div>
        </Card>
         <Card title="Exportação de Dados">
            <p className="text-sm text-gray-600 mb-4">Exporte relatórios em formato CSV.</p>
            <div className="flex space-x-2">
                <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Exportar Clientes
                </button>
                 <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
                    Exportar Financeiro
                </button>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;
