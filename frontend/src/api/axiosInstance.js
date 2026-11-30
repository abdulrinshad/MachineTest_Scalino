import axios from 'axios';
import { normalizeHttpError, validateApiResponse } from './responseHandler';

const baseURL = import.meta.env.VITE_API_BASE_URL;

if (!baseURL) {
  console.warn(
    'VITE_API_BASE_URL is not defined in environment variables. API calls may fail.'
  );
}

const axiosInstance = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(normalizeHttpError(error))
);

axiosInstance.interceptors.response.use(
  (response) => {
    // Enforce backend ResponseCode === 200 even when HTTP status is 2xx.
    validateApiResponse(response.data);
    return response;
  },
  (error) => Promise.reject(normalizeHttpError(error))
);

export default axiosInstance;
