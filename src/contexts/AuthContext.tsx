import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Mock login - in real app, make API call
    const mockUser: User = {
      id: '1',
      name: 'John Doe',
      email: email,
      phone: '+91 9934567800',
      addresses: [
        {
          id: '1',
          type: 'home',
          street: '123 XYZ',
          city: 'Bangalore',
          state: 'Karnataka',
          zipCode: '560036',
          country: 'India'
        }
      ]
    };
    setUser(mockUser);
  };

  const register = async (name: string, email: string, password: string) => {
    // Mock registration - in real app, make API call
    const mockUser: User = {
      id: '1',
      name: name,
      email: email,
      addresses: []
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};