import apiClient from "../api/axiosClient.js";

async function insertLogs(logs) {
  const { data } = await apiClient.get("/");
  return { logs: data };
}
