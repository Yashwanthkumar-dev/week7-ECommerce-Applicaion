import axios from "axios";

const api = axios.create({
  baseURL: "http://15.252.100.125:8081/api",
  withCredentials: true,
});

export default api;
