import api from "./axios";

// ================= GET =================
export const getAllProducts = () => api.get("/product");

export const getProductById = (id) => api.get(`/product/id/${id}`);

// ================= CREATE =================
export const createProduct = (formData) =>
  api.post("/product", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ================= UPDATE =================
export const updateProduct = (id, formData) =>
  api.put(`/product/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ================= DELETE =================
export const deleteProduct = (id) => api.delete(`/product/${id}`);
