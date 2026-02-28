import { jwtDecode } from 'jwt-decode';

export const saveAuth = (data) => {
  localStorage.setItem('token', data.token);
  localStorage.setItem('role', data.role);
  localStorage.setItem('name', data.name);
  localStorage.setItem('id', data.id);
};

export const getRole = () => localStorage.getItem('role');
export const getName = () => localStorage.getItem('name');
export const getId = () => localStorage.getItem('id');
export const getToken = () => localStorage.getItem('token');

export const isLoggedIn = () => {
  const token = getToken();
  if (!token) return false;
  try {
    const decoded = jwtDecode(token);
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export const logout = () => {
  localStorage.clear();
  window.location.href = '/login';
};