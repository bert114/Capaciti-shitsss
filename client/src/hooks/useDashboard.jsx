import { useAuth } from "@clerk/clerk-react";
import React, { useEffect, useState } from "react";
import { fetchWeeklySocialMood } from "../services/dashboard";
import useDashboardStore from "../store/useDashboardStore.js";

function useDashboard() {
  const [activeModal, setActiveModal] = useState(null);
  const weeklyMood = useDashboardStore((state) => state.weeklyMood);
  const setWeeklyMood = useDashboardStore((state) => state.setMood);

  useEffect(() => {
    console.log(weeklyMood);
  }, [weeklyMood]);

  useEffect(() => {
    const handleModalToggle = (event) => {
      setActiveModal(event.detail.modal);
    };

    window.addEventListener("open-app-modal", handleModalToggle);
    return () =>
      window.removeEventListener("open-app-modal", handleModalToggle);
  }, []);

  const getWeeklyMood = async () => {
    const res = await fetchWeeklySocialMood();

    setWeeklyMood(res);
  };

  return {
    activeModal,
    weeklyMood,
    getWeeklyMood,
  };
}

export default useDashboard;
