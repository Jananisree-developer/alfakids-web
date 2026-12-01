import { useState, useEffect } from 'react';
import { currentUser } from '../data';

export function useAuth() {
  const [user, setUser] = useState(currentUser);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const login = (credentials) => {
    setUser({ ...currentUser, email: credentials.email || currentUser.email });
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return { user, isAuthenticated, login, logout };
}

export default useAuth;
