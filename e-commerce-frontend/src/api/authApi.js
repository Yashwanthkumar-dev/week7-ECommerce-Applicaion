import api from "./axios";

// LOGIN
export const login = (data) => {
  return api.post("/auth/login", data, {
    withCredentials: true,
  });
};

// REGISTER
export const register = (data) => {
  return api.post("/auth/register", data);
};