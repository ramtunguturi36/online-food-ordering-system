import api from './api';

export const authService = {
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (data) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  updatePassword: async (data) => {
    const response = await api.put('/auth/password', data);
    return response.data;
  },

  updateFCMToken: async (fcmToken) => {
    const response = await api.put('/auth/fcm-token', { fcmToken });
    return response.data;
  }
};

export const foodService = {
  getAllFoods: async (params) => {
    const response = await api.get('/foods', { params });
    return response.data;
  },

  getFood: async (id) => {
    const response = await api.get(`/foods/${id}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get('/foods/categories/list');
    return response.data;
  },

  createFood: async (formData) => {
    const response = await api.post('/foods', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  updateFood: async (id, formData) => {
    const response = await api.put(`/foods/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteFood: async (id) => {
    const response = await api.delete(`/foods/${id}`);
    return response.data;
  },

  toggleAvailability: async (id) => {
    const response = await api.patch(`/foods/${id}/availability`);
    return response.data;
  }
};

export const cartService = {
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },

  addToCart: async (data) => {
    const response = await api.post('/cart/add', data);
    return response.data;
  },

  updateCartItem: async (data) => {
    const response = await api.put('/cart/update', data);
    return response.data;
  },

  removeFromCart: async (foodId) => {
    const response = await api.delete(`/cart/remove/${foodId}`);
    return response.data;
  },

  clearCart: async () => {
    const response = await api.delete('/cart/clear');
    return response.data;
  }
};

export const orderService = {
  createOrder: async (data) => {
    const response = await api.post('/orders', data);
    return response.data;
  },

  getMyOrders: async () => {
    const response = await api.get('/orders/my-orders');
    return response.data;
  },

  getOrder: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  cancelOrder: async (id, reason) => {
    const response = await api.put(`/orders/${id}/cancel`, { reason });
    return response.data;
  },

  getAllOrders: async (params) => {
    const response = await api.get('/orders', { params });
    return response.data;
  },

  updateOrderStatus: async (id, data) => {
    const response = await api.put(`/orders/${id}/status`, data);
    return response.data;
  }
};

export const paymentService = {
  createPaymentOrder: async (amount) => {
    const response = await api.post('/payment/create-order', { amount });
    return response.data;
  },

  verifyPayment: async (data) => {
    const response = await api.post('/payment/verify', data);
    return response.data;
  },

  paymentFailed: async (data) => {
    const response = await api.post('/payment/failed', data);
    return response.data;
  },

  getMyPayments: async () => {
    const response = await api.get('/payment/my-payments');
    return response.data;
  }
};

export const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  getAllUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },

  toggleUserStatus: async (id) => {
    const response = await api.patch(`/admin/users/${id}/toggle-status`);
    return response.data;
  },

  getSalesReport: async (params) => {
    const response = await api.get('/admin/reports/sales', { params });
    return response.data;
  },

  getAllPayments: async (params) => {
    const response = await api.get('/payment/all', { params });
    return response.data;
  }
};
