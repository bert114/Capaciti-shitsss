import { apiClient } from "../api/axiosClient";

async function insertLogs(logs) {
  try {
    const res = await apiClient.post("/interactions", { ...logs });

    return { success: true, response: res.data };
  } catch (error) {
    const message =
      error.response.data.message || error.message || "server error";

    return { success: false, response: { message } };
  }
}

async function getLogs(logs) {
  try {
    const res = await apiClient.get("/api/logs");
    return res.data.logs;
  } catch (error) {
    console.log(error.response);
  }
}

async function updateLogs(path, logs) {
  const res = await apiClient.put(path, logs);

  return res.data.data;
}

export { insertLogs, getLogs, updateLogs };
