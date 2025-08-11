import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  withCredentials: true,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const authAxios = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  withCredentials: true,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let refreshPromise = null;

axiosInstance.interceptors.request.use(
  (config) => {
    console.log(
      `Making request to: ${config.method?.toUpperCase()} ${config.url}`
    );
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        try {
          await refreshPromise;
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          window.location.href = "/login";
          return Promise.reject(refreshError);
        }
      }

      isRefreshing = true;
      refreshPromise = refreshAccessToken();

      try {
        await refreshPromise;
        isRefreshing = false;
        refreshPromise = null;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        refreshPromise = null;

        console.error("Token refresh failed:", refreshError);
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

const refreshAccessToken = async () => {
  try {
    const response = await authAxios.post("/user/refresh");
    console.log("Token refreshed successfully");
    return response;
  } catch (error) {
    console.error("Failed to refresh token:", error);
    throw error;
  }
};

export default axiosInstance;
export { authAxios };
