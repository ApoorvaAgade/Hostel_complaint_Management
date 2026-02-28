import axios from 'axios';

const API = axios.create({
  baseURL: '/api',  // no more http://localhost:8080
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
