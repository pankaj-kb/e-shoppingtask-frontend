import axiosInstance from "./axiosInstance";

const itemsService = {
  getHomepageItems: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== "") {
          queryParams.append(key, value);
        }
      });
      const response = await axiosInstance.get(
        `/items/gethomepageitems?${queryParams.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error("Get items API error:", error);
      const message =
        error.response?.data?.message ||
        "Unable to fetch items. Please try again.";
      throw new Error(message);
    }
  },

  addToWishlist: async (itemId) => {
    try {
      const response = await axiosInstance.post("/wishlist/add", { itemId });
      return response.data;
    } catch (error) {
      console.error("Add to wishlist API error:", error);
      const message =
        error.response?.data?.message || "Unable to add to wishlist.";
      throw new Error(message);
    }
  },

  removeFromWishlist: async (itemId) => {
    try {
      const response = await axiosInstance.post("/wishlist/remove", { itemId });
      return response.data;
    } catch (error) {
      console.error("Remove from wishlist API error:", error);
      const message =
        error.response?.data?.message || "Unable to remove from wishlist.";
      throw new Error(message);
    }
  },

  getWishlist: async (page = 1, limit = 12) => {
    try {
      const response = await axiosInstance.get(
        `/wishlist/get?page=${page}&limit=${limit}`
      );
      return response.data;
    } catch (error) {
      console.error("Get wishlist API error:", error);
      const message =
        error.response?.data?.message || "Unable to fetch wishlist.";
      throw new Error(message);
    }
  },

  getCart: async () => {
    try {
      const response = await axiosInstance.get("/cart/");
      return response.data;
    } catch (error) {
      console.error("Get cart API error:", error);
      const message = error.response?.data?.message || "Unable to fetch cart.";
      throw new Error(message);
    }
  },

  addToCart: async (itemId, quantity = 1) => {
    try {
      const response = await axiosInstance.post("/cart/add-item", { itemId, quantity });
      return response.data;
    } catch (error) {
      console.error("Add to cart API error:", error);
      const message = error.response?.data?.message || "Unable to add to cart.";
      throw new Error(message);
    }
  },


  removeFromCart: async (itemId) => {
    try {
      const response = await axiosInstance.delete(`/cart/remove-item/${itemId}`);
      return response.data;
    } catch (error) {
      console.error("Remove from cart API error:", error);
      const message = error.response?.data?.message || "Unable to remove from cart.";
      throw new Error(message);
    }
  },


  createOrder: async (orderData) => {
    try {
      const response = await axiosInstance.post("/order/create", orderData);
      return response.data;
    } catch (error) {
      console.error("Create order API error:", error);
      const message = error.response?.data?.message || "Unable to create order.";
      throw new Error(message);
    }
  },

  getUserOrders: async (page = 1, limit = 10) => {
    try {
      const response = await axiosInstance.get(`/order/?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error("Get user orders API error:", error);
      const message = error.response?.data?.message || "Unable to fetch orders.";
      throw new Error(message);
    }
  },

  getOrderById: async (orderId) => {
    try {
      const response = await axiosInstance.get(`/order/${orderId}`);
      return response.data;
    } catch (error) {
      console.error("Get order by ID API error:", error);
      const message = error.response?.data?.message || "Unable to fetch order.";
      throw new Error(message);
    }
  },

  registerUser: async (userData) => {
    try {
      const response = await axiosInstance.post("/user/register", userData);
      return response.data;
    } catch (error) {
      console.error("Register user API error:", error);
      const message = error.response?.data?.message || "Unable to register user.";
      throw new Error(message);
    }
  },

  loginUser: async (loginData) => {
    try {
      const response = await axiosInstance.post("/user/login", loginData);
      return response.data;
    } catch (error) {
      console.error("Login user API error:", error);
      const message = error.response?.data?.message || "Unable to login.";
      throw new Error(message);
    }
  },

  logoutUser: async () => {
    try {
      const response = await axiosInstance.post("/user/logout");
      return response.data;
    } catch (error) {
      console.error("Logout user API error:", error);
      const message = error.response?.data?.message || "Unable to logout.";
      throw new Error(message);
    }
  },

  refreshAccessToken: async (refreshToken) => {
    try {
      const response = await axiosInstance.post("/user/refreshtoken", { refreshToken });
      return response.data;
    } catch (error) {
      console.error("Refresh access token API error:", error);
      const message = error.response?.data?.message || "Unable to refresh token.";
      throw new Error(message);
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await axiosInstance.get("/user/me");
      return response.data;
    } catch (error) {
      console.error("Get current user API error:", error);
      const message = error.response?.data?.message || "Unable to fetch user.";
      throw new Error(message);
    }
  },

  getAllOrders: async (page = 1, limit = 20) => {
    try {
      const response = await axiosInstance.get(`/order/all?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error("Get all orders API error:", error);
      const message = error.response?.data?.message || "Unable to fetch all orders.";
      throw new Error(message);
    }
  },
};

export default itemsService;
