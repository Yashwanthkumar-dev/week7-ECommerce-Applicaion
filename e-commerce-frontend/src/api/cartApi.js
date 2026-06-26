import api from "./axios";

export const addToCart = (userId, productId, qty) =>
  api.post(`/cart/user/${userId}/add/${productId}/${qty}`);

export const getCart = (userId) => api.get(`/cart/${userId}`);
export const deleteCart = (cartId) => api.delete(`/cart/${cartId}`);
