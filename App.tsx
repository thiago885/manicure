
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AppointmentsPage from './pages/AppointmentsPage';
import ClientsPage from './pages/ClientsPage';
import StaffPage from './pages/StaffPage';
import ServicesPage from './pages/ServicesPage';
import FinancePage from './pages/FinancePage';
import SettingsPage from './pages/SettingsPage';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import { UserRole } from './types';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Main />
      </HashRouter>
    </AuthProvider>
  );
};

const Main: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/appointments" element={<AppointmentsPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/staff" element={<ProtectedRoute component={StaffPage} requiredRole={UserRole.ADMIN} />} />
            <Route path="/services" element={<ProtectedRoute component={ServicesPage} requiredRole={UserRole.ADMIN} />} />
            <Route path="/finance" element={<ProtectedRoute component={FinancePage} requiredRole={UserRole.ADMIN} />} />
            <Route path="/settings" element={<ProtectedRoute component={SettingsPage} requiredRole={UserRole.ADMIN} />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

interface ProtectedRouteProps {
  component: React.ComponentType;
  requiredRole: UserRole;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ component: Component, requiredRole }) => {
  const { user } = useAuth();

  if (user?.role !== requiredRole) {
    return <Navigate to="/dashboard" />;
  }

  return <Component />;
};

export default App;
