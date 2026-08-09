import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Request interceptor to automatically inject access token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle auto token refresh upon 401 Unauthorized errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refresh = localStorage.getItem("refresh");
      if (refresh) {
        try {
          // Poll refresh URL (Note: using direct axios bypasses custom headers)
          const response = await axios.post(`${import.meta.env.VITE_API_URL}/accounts/refresh/`, {
            refresh: refresh,
          });
          const newAccess = response.data.access;
          localStorage.setItem("access", newAccess);
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return api(originalRequest);
        } catch (refreshError) {
          console.error("Refresh token expired. Logging user out.", refreshError);
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
          // Clear profile and trigger reload to login
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;