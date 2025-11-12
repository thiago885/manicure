
import React from 'react';
import { useAuth } from '../../hooks/useAuth';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between h-20 px-6 bg-white border-b border-gray-200">
      <div>
        {/* Placeholder for breadcrumbs or page title */}
        <h2 className="text-xl font-semibold text-gray-800">Bem-vinda, {user?.name.split(' ')[0]}!</h2>
      </div>
      <div className="flex items-center">
        <span className="mr-4 text-sm text-gray-600">{user?.role}</span>
        <button
          onClick={logout}
          className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
        >
          Sair
        </button>
      </div>
    </header>
  );
};

export default Header;
