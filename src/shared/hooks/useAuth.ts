'use client';

import { useStore } from '@/core/state/store';

export function useAuth() {
  const { user, setUser } = useStore();
  
  const login = async (method: 'google' | 'wallet') => {
    console.log('Login:', method);
  };
  
  const logout = () => {
    setUser(null);
  };
  
  return {
    user,
    isAuthenticated: !!user,
    login,
    logout,
  };
}
