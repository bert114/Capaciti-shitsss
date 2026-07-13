import { useAuth } from "@clerk/clerk-react";
import React, { useEffect } from "react";

import useDashboardStore from "../store/useDashboardStore.js";

function useDashboard() {
  const { getToken } = useAuth();

  const fetchDashboardData = useDashboardStore(
    (state) => state.fetchDashboardData,
  );

  const battery = useDashboardStore((state) => state.battery);

  const getDashboardData = () => {
    fetchDashboardData(getToken);
  };

  return {
    battery,
    getDashboardData,
  };
}

export default useDashboard;
