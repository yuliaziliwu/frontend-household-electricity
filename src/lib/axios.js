import {
  getAccessToken,
  setAccessToken,
  getRefreshToken,
  removeTokens,
  setRefreshToken
} from './auth-services';
import axios from 'axios';

const API_URL = process.env.VITE_API_ENDPOINT;
const instance = axios.create({
  baseURL: API_URL,
  withCredentials: true
});

instance.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

let refreshPromise = null;
const clearPromise = () => (refreshPromise = null);

async function refreshToken(token, refreshtoken) {
  const response = await axios.post(`${API_URL}auth/refresh-token`, {
    token,
    refreshtoken
  });
  return response;
}

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshtoken = getRefreshToken();
      const token = getAccessToken();

      if (refreshtoken) {
        if (!refreshPromise) {
          refreshPromise = refreshToken(token, refreshtoken).finally(clearPromise);
          const res = await refreshPromise;
          if (res.status === 200) {
            const { token, refreshtoken } = res.data;

            setAccessToken(token);
            setRefreshToken(refreshtoken);

            originalRequest.headers.Authorization = `Bearer ${token}`;

            return instance(originalRequest);
          }
        }
      }

      removeTokens();
    }

    return Promise.reject(error);
  }
);

export default instance;
