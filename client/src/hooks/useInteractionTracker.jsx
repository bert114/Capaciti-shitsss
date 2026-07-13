import React, { useEffect, useState } from "react";
import { useLogForm } from "./useLogForm";
import useDashboard from "./useDashboard";

function useInteractionTracker() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    energyLog,
    interactions,
    batteryInput,
    moodInput,
    category,
    customName,
    duration,
    drainScore,
    setBatteryInput,
    setMoodInput,
    setCategory,
    setCustomName,
    setDuration,
    setDrainScore,
    handleSaveBaseline,
    handleAddInteraction,
    handleDeleteInteraction,
  } = useLogForm();

  const { battery } = useDashboard();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    if (isModalOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const batteryOptions = [25, 50, 75, 100];
  const moodOptions = [
    { value: 2, label: "Very Low" },
    { value: 4, label: "Low" },
    { value: 6, label: "Balanced" },
    { value: 8, label: "Good" },
    { value: 10, label: "Vibrant" },
  ];
  const categoryOptions = [
    "Work",
    "Family",
    "Friends",
    "Romantic",
    "Public/Strangers",
  ];
  const durationPresets = [15, 30, 60, 120];

  const isCurrentlyCharge = drainScore >= 0;
  const activeIntensityValue = Math.abs(drainScore) || 1;

  const handleImpactDirectionToggle = (direction) => {
    if (direction === "drain") {
      setDrainScore(-activeIntensityValue);
    } else {
      setDrainScore(activeIntensityValue);
    }
  };

  const handleIntensityChange = (level) => {
    setDrainScore(isCurrentlyCharge ? level : -level);
  };

  const interceptFormSubmit = (e) => {
    handleAddInteraction(e);
    setIsModalOpen(false);
  };

  return {
    batteryOptions,
    moodOptions,
    categoryOptions,
    durationPresets,
    category,
    customName,
    duration,

    isCurrentlyCharge,
    activeIntensityValue,
    isModalOpen,
    isCurrentlyCharge,

    handleImpactDirectionToggle,
    handleIntensityChange,
    interceptFormSubmit,
    setIsModalOpen,
  };
}

export default useInteractionTracker;
