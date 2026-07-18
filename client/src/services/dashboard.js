import { apiClient } from "../api/axiosClient.js";

export const fetchWeeklySocialMood = async () => {
  try {
    const response = await apiClient.get(`/analytics/dashboard/weeklyMood`);
    return response.data;
  } catch (error) {
    console.error(`Error in fetchWeeklySocialMood for user:`, error);

    const errorMessage =
      error.response?.data?.error || "Failed to fetch weekly mood metrics.";
    throw new Error(errorMessage);
  }
};
