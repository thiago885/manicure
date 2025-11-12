
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';

const LoginPage: React.FC = () => {
  const { login, loginByRole } = useAuth();
  const [email, setEmail] = useState('teste@gmail.com');
  const [password, setPassword] = useState('12345678');
  const [error, setError] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(email, password);
    if (!success) {
      setError('E-mail ou senha inválidos.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary">Glamour Nails</h1>
          <p className="mt-2 text-gray-600">Sistema de Gestão</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLoginSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                placeholder="Endereço de e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Entrar
            </button>
          </div>
        </form>
        <div className="text-center text-sm text-gray-500">
            <p>Ou, para fins de demonstração, selecione um perfil:</p>
            <div className="flex justify-center space-x-2 mt-4">
                <button onClick={() => loginByRole(UserRole.ADMIN)} className="px-3 py-1 bg-red-100 text-red-700 rounded-full">Admin</button>
                <button onClick={() => loginByRole(UserRole.MANICURE)} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">Manicure</button>
                <button onClick={() => loginByRole(UserRole.RECEPTIONIST)} className="px-3 py-1 bg-green-100 text-green-700 rounded-full">Recepção</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
