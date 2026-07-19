import { apiClient } from "../api/axiosClient";
import useDashboardStore from "../store/useDashboardStore.js";

const ENDPOINT = "/logs/energy";

export const updateEnergy = (energy) => {
  const cb = useDashboardStore.getState().setEnergy;

  cb({ current_battery: energy });
};

const upsertEnergy = async (payload) => {
  const response = await apiClient.post(ENDPOINT, payload);

  const resData = response.data;

  updateEnergy(resData.data.current_battery);

  return resData.data;
};

export { upsertEnergy };
