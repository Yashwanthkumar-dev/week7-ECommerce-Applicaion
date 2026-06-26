import api from "./axios";

export const getCategories = () => api.get("/category");
export const createCategory = (data) => api.post("/category", data);
export const updateCategory = (id, data) => api.put(`/category/${id}`, data);
export const deleteCategory = (id) => api.delete(`/category/${id}`);
export const getProductById = (id) => api.get(`/product/id/${id}`);
export const getProductsByCategory = (categoryId) =>
  api.get(`/product/category/${categoryId}`);
