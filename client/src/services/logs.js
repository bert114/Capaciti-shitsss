import apiClient from "../api/axiosClient.js";

async function insertLogs(logs) {
  const data = await apiClient.post("/api/logs", { ...logs });
  return data;
}

async function getLogs(logs) {
  try {
    const res = await apiClient.get("/api/logs");
    return res.data.logs;
  } catch (error) {
    console.log(error.response);
  }
}

export { insertLogs, getLogs };
