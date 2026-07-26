import { useState, useCallback } from "react";
import { apiClient } from "../../api/axiosClient.js";
import { getDashboardData } from "../dashboard/dashboard.service.js";
import { useModal } from "./useModal.js";

export const useEnergyLogs = () => {
  const { closeModal } = useModal();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET: Fetch all energy logs for the user
  const fetchAllLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // apiClient baseURL is already "/api/v1/"
      const response = await apiClient.get("logs/energy");
      const data = response.data;

      if (data.success) {
        setLogs(data.data);
      }
      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error("Failed to fetch all logs:", message);
    } finally {
      setLoading(false);
      closeModal();
    }
  }, []);

  // GET: Fetch a single log by date (YYYY-MM-DD)
  const fetchLogByDate = useCallback(async (date) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get(`logs/energy/${date}`);
      return response.data.result;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error(`Failed to fetch log for ${date}:`, message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // POST: Upsert an energy log
  const upsertLog = useCallback(async (logData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.post("/logs/energy", logData);
      const data = response.data.result;

      if (response.success) {
        setLogs((prevLogs) => {
          const exists = prevLogs.find(
            (l) => l.log_date === data.data.log_date,
          );
          if (exists) {
            return prevLogs.map((l) =>
              l.log_date === data.data.log_date ? data.data : l,
            );
          }
          return [data.data, ...prevLogs].sort(
            (a, b) => new Date(b.log_date) - new Date(a.log_date),
          );
        });
      }

      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error("Failed to upsert log:", message);
    } finally {
      await getDashboardData();
      setLoading(false);
    }
  }, []);

  // PATCH: Update specific fields of an existing log
  const updateLog = useCallback(async (date, updateData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.patch(
        `/logs/energy/${date}`,
        updateData,
      );
      const data = response.data;

      if (data.success) {
        setLogs((prevLogs) =>
          prevLogs.map((log) =>
            log.log_date === date ? { ...log, ...data.data } : log,
          ),
        );
      }
      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error(`Failed to update log for ${date}:`, message);
    } finally {
      setLoading(false);
    }
  }, []);

  // DELETE: Remove a log by date
  const deleteLog = useCallback(async (date) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.delete(`/logs/energy/${date}`);
      const data = response.data;

      if (data.success) {
        setLogs((prevLogs) => prevLogs.filter((log) => log.log_date !== date));
      }
      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error(`Failed to delete log for ${date}:`, message);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    logs,
    loading,
    error,
    fetchAllLogs,
    fetchLogByDate,
    upsertLog,
    updateLog,
    deleteLog,
  };
};
