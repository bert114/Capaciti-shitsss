import { apiClient } from "../../api/axiosClient.js";
import { useDashboardStore } from "./dashboard.store.js";

export const getDashboardData = async () => {
  try {
    const res = await apiClient.get(`/analytics/dashboard`);
    const setData = useDashboardStore.getState().setDashboard;

    setData(res.data);

    return res.data;
  } catch (error) {
    console.log(error.message);
    //displayErrorToast({ message: error.message });
    return false;
  }
};
