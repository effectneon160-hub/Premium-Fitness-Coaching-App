import React, { useState, createContext, useContext, ReactNode } from 'react';
import { User, SubscriptionStatus } from '../types';
import { currentUser as mockUser } from '../data/mockData';
interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdminMode: boolean;
  login: (email: string) => void;
  logout: () => void;
  updateSubscription: (status: SubscriptionStatus) => void;
  toggleAdminMode: () => void;
}
const AppContext = createContext<AppContextType | undefined>(undefined);
export function AppProvider({ children }: {children: ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const login = (email: string) => {
    // Simulate login with mock user
    setUser({
      ...mockUser,
      email
    });
  };
  const logout = () => {
    setUser(null);
    setIsAdminMode(false);
  };
  const updateSubscription = (subscription: SubscriptionStatus) => {
    if (user) {
      setUser({
        ...user,
        subscription
      });
    }
  };
  const toggleAdminMode = () => {
    setIsAdminMode(!isAdminMode);
  };
  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdminMode,
        login,
        logout,
        updateSubscription,
        toggleAdminMode
      }}>
      
      {children}
    </AppContext.Provider>);

}
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}