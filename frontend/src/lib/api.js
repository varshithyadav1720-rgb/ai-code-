import axios from "axios";

console.log("ENV =", import.meta.env);

const BACKEND = import.meta.env.VITE_BACKEND_URL;

console.log("BACKEND =", BACKEND);

export const API = `${BACKEND}/api`;

console.log("API =", API);

export const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("codeos_token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});