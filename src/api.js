import axios from "axios";

// All calls go through the API gateway (which load-balances to the services via Eureka)
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:8081" });

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    // Expired / invalid token -> force re-login
    if (err.response?.status === 401 && !location.pathname.startsWith("/login")) {
      localStorage.clear();
      location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export const errMsg = (e) =>
  e.response?.data?.message ||
  (e.response?.status === 403 ? "Access denied (403)" : null) ||
  (e.code === "ERR_NETWORK" ? "Cannot reach the gateway on port 8081. Is the backend running?" : e.message) ||
  "Something went wrong";

export default api;
