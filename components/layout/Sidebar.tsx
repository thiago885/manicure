
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { UserRole } from '../../types';

const iconPaths = {
  dashboard: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",
  appointments: "M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM7 12h5v5H7v-5z",
  clients: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
  staff: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  services: "M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM6.24 5h11.52l.83 1H5.42l.82-1zM5 19V8h14v11H5zm8-6h-2v2H9v-2H7v-2h2V9h2v2h2v2z",
  finance: "M4 10h12v2H4v-2zm0 4h12v2H4v-2zm0-8h12v2H4V6zm16 0v12h3V6h-3z",
  settings: "M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"
};

const NavItem: React.FC<{ to: string; label: string; iconPath: string; }> = ({ to, label, iconPath }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center px-4 py-3 text-gray-700 hover:bg-rose-100 hover:text-primary rounded-lg transition-colors duration-200 ${
        isActive ? 'bg-rose-100 text-primary font-semibold' : ''
      }`
    }
  >
    <svg className="h-6 w-6 mr-3 fill-current" viewBox="0 0 24 24">
      <path d={iconPath} />
    </svg>
    {label}
  </NavLink>
);

const Sidebar: React.FC = () => {
    const { user } = useAuth();

    const navLinks = [
        { to: '/dashboard', label: 'Dashboard', icon: 'dashboard', roles: [UserRole.ADMIN, UserRole.MANICURE, UserRole.RECEPTIONIST] },
        { to: '/appointments', label: 'Agenda', icon: 'appointments', roles: [UserRole.ADMIN, UserRole.MANICURE, UserRole.RECEPTIONIST] },
        { to: '/clients', label: 'Clientes', icon: 'clients', roles: [UserRole.ADMIN, UserRole.RECEPTIONIST] },
        { to: '/staff', label: 'Funcionários', icon: 'staff', roles: [UserRole.ADMIN] },
        { to: '/services', label: 'Serviços', icon: 'services', roles: [UserRole.ADMIN] },
        { to: '/finance', label: 'Financeiro', icon: 'finance', roles: [UserRole.ADMIN] },
        { to: '/settings', label: 'Configurações', icon: 'settings', roles: [UserRole.ADMIN] },
    ];
    
    return (
        <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200">
            <div className="flex items-center justify-center h-20 border-b">
                <h1 className="text-2xl font-bold text-primary">Glamour Nails</h1>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2">
                {navLinks.filter(link => user && link.roles.includes(user.role)).map(link => (
                    <NavItem key={link.to} to={link.to} label={link.label} iconPath={iconPaths[link.icon as keyof typeof iconPaths]} />
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
