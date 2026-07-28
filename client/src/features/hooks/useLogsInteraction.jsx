import { useState, useCallback } from "react";
import { apiClient } from "../../api/axiosClient.js";
import { useModal } from "./useModal.js";
import { getDashboardData } from "../dashboard/dashboard.service.js";
import { toast } from "../../utils/dashboard.js";

export const useLogsInteraction = () => {
  const { closeModal } = useModal();
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 1. READ: Fetch all interactions
  const fetchAllInteractions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get("interactions");
      const data = response.data;
      if (data.success) {
        setInteractions(data.result);
      }

      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error("Failed to fetch interactions:", message);
    } finally {
      getDashboardData();
      setLoading(false);
    }
  }, []);

  // 2. CREATE: Insert a new interaction
  const insertInteraction = useCallback(async (interactionData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.post("interactions", interactionData);
      const data = response.data;

      if (data.success) {
        // Optimistically add the new item to the top of the array
        setInteractions((prev) => [data.result, ...prev]);
      }

      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error("Failed to insert interaction:", message);
      throw err;
    } finally {
      await getDashboardData();
      closeModal();
      setLoading(false);
    }
  }, []);

  // 3. UPDATE: Edit an existing interaction by ID
  const updateInteraction = useCallback(async (id, updateData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.patch(`interactions/${id}`, updateData);
      const data = response.data;

      if (data.success) {
        // Update the item locally in state
        setInteractions((prev) =>
          prev.map((item) => (item.id === id ? data.result : item)),
        );
      }
      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error(`Failed to update interaction ${id}:`, message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // 4. DELETE: Remove an interaction by ID
  const deleteInteraction = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.delete(`interactions/${id}`);
      const data = response.data;

      if (data.success) {
        // Filter out the deleted item from local state
        setInteractions((prev) => prev.filter((item) => item.id !== id));
      }
      return data;
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      setError(message);
      console.error(`Failed to delete interaction ${id}:`, message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    interactions,
    loading,
    error,
    fetchAllInteractions,
    insertInteraction,
    updateInteraction,
    deleteInteraction,
  };
};
