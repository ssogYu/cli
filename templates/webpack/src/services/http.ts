import axios from 'axios';
import { appEnv } from '@/config/env';

export const httpClient = axios.create({
  baseURL: appEnv.apiBaseUrl,
  timeout: 10000,
});

httpClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const fallbackMessage = '请求失败，请稍后再试。';
    return Promise.reject(new Error(error?.response?.data?.message ?? fallbackMessage));
  },
);
