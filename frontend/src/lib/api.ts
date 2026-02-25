// ARQUIVO: frontend/src/lib/api.ts
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3333/api',
});

// Interceptor: Antes de cada requisição, veja se tem token salvo e adicione no cabeçalho
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pet-token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});