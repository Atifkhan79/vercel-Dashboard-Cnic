import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://vercel-backend-cnic.vercel.app/api",
});

API.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }
  return config;
});

export default API;