import api from "./axios";

export const getUsers = () => api.get("/users/profile");
export const updateUser = (id, data) => api.put(`/users/profile/${id}`, data);
export const deleteUser = (id) => api.delete(`/users/profile/${id}`);