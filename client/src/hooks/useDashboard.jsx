import { useAuth } from "@clerk/clerk-react";
import React, { useEffect, useState } from "react";
import {
  fetchWeeklySocialMood,
  getEnergy,
  getEnergyFlux,
} from "../services/dashboard";
import useDashboardStore from "../store/useDashboardStore.js";

function useDashboard() {
  const [activeModal, setActiveModal] = useState(null);
  const weeklyMood = useDashboardStore((state) => state.weeklyMood);
  const setWeeklyMood = useDashboardStore((state) => state.setMood);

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

  const getEnergyByDate = async () => {
    const res = await getEnergy();

    return res.current_battery;
  };

  const getInteractionAnalysis = async () => {
    const res = await getEnergyFlux();

    console.log(res);

    //setActiveModal(res);
  };

  return {
    activeModal,
    weeklyMood,
    getWeeklyMood,
    getEnergyByDate,
    getInteractionAnalysis,
  };
}

export default useDashboard;
