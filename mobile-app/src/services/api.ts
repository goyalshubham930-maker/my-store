import axios from 'axios';
import Constants from 'expo-constants';

const api = axios.create({
  baseURL: (Constants.expoConfig?.extra as any)?.apiUrl || 'http://localhost:5000/api'
});

export const setAuthToken = (token?: string) => {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete api.defaults.headers.common.Authorization;
};

export default api;
