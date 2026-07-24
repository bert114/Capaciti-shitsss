import { apiClient } from "../api/axiosClient.js";
import useDashboardStore from "../store/useDashboardStore.js";
import { getFormattedDate } from "../utils/date.js";
import { displayErrorToast, displaySuccessToast } from "../utils/toast.js";

export const dailyOverView = async () => {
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

export const getEnergy = async () => {
  const setEnergy = useDashboardStore.getState().setEnergy;

  try {
    const res = await apiClient.get(`/logs/energy/${getFormattedDate()}`);

    console.log(res);

    setEnergy(res.data.result);

    return { success: true, res: res.data.result };
  } catch (error) {
    console.log(error.message);
    return { success: false, res: "error" };
  }
};

const getWeeklyMood = async () => {
  const res = await dailyOverView();

  setWeeklyMood(res);
};

export const getEnergyFlux = async () => {
  const setEnergyFlux = useDashboardStore.getState().setFlux;

  try {
    const res = await apiClient.get(`/analytics/dashboard/energyFlux`);

    setEnergyFlux(res.data.energyFlux);

    return res.data.energyFlux;
  } catch (error) {
    displayErrorToast({ message: error.message });
    return false;
  }
};

// new

export async function initializedDb() {
  try {
    const data1 = await dailyOverView();
    const data2 = await getEnergy();
    // const data3 = await getWeeklyMood();

    const result = { ...data1, ...data2 };

    console.log(result);

    return "testing";
  } catch (error) {
    console.log(error.message);
    displayErrorToast({ message: error.message });
    return "error test";
  }
}
