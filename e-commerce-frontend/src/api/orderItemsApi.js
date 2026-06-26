import api from "./axios";

export const addItemToOrder = (orderId, productId, qty) =>
  api.post(`/orderItems/${orderId}/items/${productId}/${qty}`);

export const getOrderItems = () => api.get(`/orderItems`);

export const deleteOrderItem = (id) => api.delete(`/orderItems/${id}`);

export const checkout = (userId) =>
  api.post(`/orderItems/checkout/${userId}`);