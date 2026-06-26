import api from "./axios";

export const createOrder = (userId, items) =>
  api.post(`/orders/user/${userId}`, items, {
    headers: { "Content-Type": "application/json" },
  });

export const getOrderById = (id) => api.get(`/orders/${id}`);

export const getUserOrders = (id) => api.get(`/orders/user/${id}`);

export const cancelOrder = (id) => api.delete(`/orders/${id}/cancel`);

export const getAllOrders = () => api.get(`/orders/all`);

export const updateOrderStatus = (id, status) =>
  api.put(`/orders/${id}/status`, null, { params: { status } });
