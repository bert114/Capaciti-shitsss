import axios from "axios";
import { useUserStore } from "../store/user.store.js";

const apiClient = axios.create({
  baseURL: "http://localhost:3000/api/v1/",
});

apiClient.interceptors.request.use(
  (config) => {
    const token = useUserStore.getState().token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default apiClient;
