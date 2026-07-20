import { useState, useCallback } from "react";
import { apiClient } from "../api/axiosClient.js";
import { dispatchModalTrigger, toast } from "../utils/dashboard.js";
import { updateEnergy, upsertEnergy } from "../services/energy.js";
import { displayErrorToast, displaySuccessToast } from "../utils/toast.js";

const ENDPOINT = "/logs/energy";

export const useEnergyLog = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentLog, setCurrentLog] = useState(null);
  const [logs, setLogs] = useState([]);

  const submitLog = useCallback(async (payload, refresh = null) => {
    setLoading(true);
    setError(null);
    try {
      const res = await upsertEnergy(payload);

      displaySuccessToast({ message: "mood updated", type: "modal" });

      setCurrentLog(res);
      updateEnergy(res.current_battery);

      await refresh();
    } catch (err) {
      // const serverError = err.response?.data?.error || "Failed to submit log";
      // setError(serverError);

      displayErrorToast({ message: err.message });
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get(ENDPOINT);
      setLogs(response.data.data);
    } catch (err) {
      const serverError = err.response?.data?.error || "Failed to fetch logs";
      setError(serverError);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLogByDate = useCallback(async (date) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get(`${ENDPOINT}/${date}`);
      setCurrentLog(response.data.data);
      return response.data.data;
    } catch (err) {
      if (err.response?.status === 404) {
        setCurrentLog(null);
        return null;
      }
      const serverError = err.response?.data?.error || "Failed to fetch log";
      setError(serverError);
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteLog = useCallback(
    async (date) => {
      setLoading(true);
      setError(null);
      try {
        await apiClient.delete(`${ENDPOINT}/${date}`);

        if (currentLog?.log_date === date) setCurrentLog(null);
        setLogs((prev) => prev.filter((log) => log.log_date !== date));
      } catch (err) {
        const serverError = err.response?.data?.error || "Failed to delete log";
        setError(serverError);
      } finally {
        setLoading(false);
      }
    },
    [currentLog],
  );

  return {
    loading,
    error,
    currentLog,
    logs,
    submitLog,
    fetchLogs,
    fetchLogByDate,
    deleteLog,
  };
};
