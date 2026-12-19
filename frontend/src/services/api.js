import axios from 'axios';
import useAuthStore from '../store/authStore';
import { apiBaseUrl } from './backendUrl';

const api = axios.create({
  baseURL: apiBaseUrl,
});

function isApiRequest(url) {
  try {
    return new URL(url || '', apiBaseUrl).origin === new URL(apiBaseUrl).origin;
  } catch {
    return false;
  }
}

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token && isApiRequest(config.url)) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.endsWith('/auth/login');
    if (
      isApiRequest(error.config?.url) &&
      error.response?.status === 401 &&
      !isLoginRequest
    ) {
      useAuthStore.getState().logout();
    }

    return Promise.reject(error);
  },
);

export default api;
