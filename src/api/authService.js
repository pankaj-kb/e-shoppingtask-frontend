import axiosInstance, { authAxios } from "./axiosInstance";

const authService = {
  login: async (credentials) => {
    try {
      const response = await authAxios.post("/user/login", credentials);
      return response.data;
    } catch (error) {
      console.error("Login API error:", error);
      const message =
        error.response?.data?.message || "Unable to login. Please try again.";
      throw new Error(message);
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/user/logout");
    } catch (error) {
      console.error("Logout API error:", error);
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await authAxios.get("/user/me");
      return response.data;
    } catch (error) {
      if (error.response?.status === 401) return null;
      throw error;
    }
  },
};

export default authService;
