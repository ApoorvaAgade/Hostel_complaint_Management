import { createContext, useContext, useState } from 'react';
import { getRole, getName, isLoggedIn } from '../utils/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
  const [role, setRole] = useState(getRole());
  const [name, setName] = useState(getName());

  const login = (data) => {
    setLoggedIn(true);
    setRole(data.role);
    setName(data.name);
  };

  const logout = () => {
    localStorage.clear();
    setLoggedIn(false);
    setRole(null);
    setName(null);
  };

  return (
    <AuthContext.Provider value={{ loggedIn, role, name, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);