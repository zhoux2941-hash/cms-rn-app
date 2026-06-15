import React, { createContext, useContext, useState, useCallback } from 'react';

export interface MockUser {
  id: string;
  nickname: string;
  avatar: string;
}

interface AuthContextType {
  user: MockUser | null;
  isLoggedIn: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);

  const login = useCallback((username: string, password: string): boolean => {
    if (!username.trim() || !password.trim()) {
      return false;
    }
    setUser({
      id: 'user_001',
      nickname: username.trim(),
      avatar: 'https://picsum.photos/100/100?random=99',
    });
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
