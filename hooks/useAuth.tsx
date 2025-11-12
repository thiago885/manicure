
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  loginByRole: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsersWithPasswords: (User & { password?: string })[] = [
  { id: '1', name: 'Ana Admin', email: 'admin@glamour.com', role: UserRole.ADMIN, password: 'adminpassword' },
  { id: '2', name: 'Beatriz Manicure', email: 'manicure@glamour.com', role: UserRole.MANICURE, password: 'manicurepassword' },
  { id: '3', name: 'Carla Recepção', email: 'recepcao@glamour.com', role: UserRole.RECEPTIONIST, password: 'receptionistpassword' },
  { id: '4', name: 'Admin Teste', email: 'teste@gmail.com', role: UserRole.ADMIN, password: '12345678' },
];


export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // In a real app, this would involve an API call to Supabase Auth
    console.log(`Simulating login for user: ${email}`);
    const foundUser = mockUsersWithPasswords.find(u => u.email === email && u.password === password);
    if (foundUser) {
        const { password, ...userToSet } = foundUser;
        setUser(userToSet);
        return true;
    }
    return false;
  };
  
  const loginByRole = (role: UserRole) => {
    // In a real app, this would involve an API call to Supabase Auth
    console.log(`Simulating login for role: ${role}`);
    // Find the first user with the specified role for the demo buttons
    const foundUser = mockUsersWithPasswords.find(u => u.role === role);
    if (foundUser) {
        const { password, ...userToSet } = foundUser;
        setUser(userToSet);
    }
  };


  const logout = () => {
    // In a real app, this would call Supabase signout
    console.log('Simulating logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginByRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
