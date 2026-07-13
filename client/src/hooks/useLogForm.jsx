import { useState, useEffect } from "react";
import { useAuth } from "@clerk/clerk-react";
import { useLogStore } from "../store/userLog22.js";
import { useUi } from "../store/uiStore.js";

export function useLogForm() {
  const { getToken } = useAuth();

  // Extract global store metrics & actions
  const energyLog = useLogStore((state) => state.energyLog);
  const interactions = useLogStore((state) => state.interactions);
  const fetchDailyLogs = useLogStore((state) => state.fetchDailyLogs);
  const saveBaseline = useLogStore((state) => state.saveBaseline);
  const addInteraction = useLogStore((state) => state.addInteraction);
  const deleteInteraction = useLogStore((state) => state.deleteInteraction);
  const isLoading = useLogStore((state) => state.isLoading);

  const showMessage = useUi((state) => state.showToast);

  // --- LOCAL TRANSITIONAL FORM STATES ---
  const [batteryInput, setBatteryInput] = useState(50);
  const [moodInput, setMoodInput] = useState(5);

  const [category, setCategory] = useState("Work");
  const [customName, setCustomName] = useState("");
  const [duration, setDuration] = useState("");
  const [drainScore, setDrainScore] = useState(0);
  const [logState, setLogState] = useState(null);

  // Fetch data on initial mount
  useEffect(() => {
    fetchDailyLogs(getToken);
  }, [fetchDailyLogs, getToken]);

  // Synchronize dynamic defaults when energyLog aggregates load from backend
  useEffect(() => {
    if (energyLog) {
      setBatteryInput(energyLog.current_battery ?? 50);
      setMoodInput(energyLog.mood_score ?? 5);
    }
  }, [energyLog]);

  // --- SUBMISSION HANDLERS ---

  const handleSaveBaseline = async (e) => {
    e.preventDefault();

    const payload = {
      current_battery: batteryInput,
      mood_score: moodInput,
    };

    const result = await saveBaseline(getToken, payload);
    if (!result.success) {
      showMessage(result.error.message, "error");
      return;
    }

    showMessage("Daily overview updated!");
  };

  const handleAddInteraction = async (e) => {
    e.preventDefault();
    const payload = {
      relationship_category: category,
      custom_name: customName.trim() || null,
      duration_minutes: parseInt(duration, 10) || 0,
      drain_score: parseInt(drainScore, 10) || 0,
    };

    const result = await addInteraction(getToken, payload);
    if (result.success) {
      // Clear specific interaction form inputs cleanly
      setCustomName("");
      setDuration("");
      setDrainScore(0);
    }
  };

  const handleDeleteInteraction = async (id) => {
    if (window.confirm("Delete this log entry?")) {
      await deleteInteraction(getToken, id);
    }
  };

  return {
    // Shared Store States
    energyLog,
    interactions,

    // Form Input Values
    batteryInput,
    moodInput,
    category,
    customName,
    duration,
    drainScore,

    // Controlled Setters
    setBatteryInput,
    setMoodInput,
    setCategory,
    setCustomName,
    setDuration,
    setDrainScore,

    // Form Handlers
    handleSaveBaseline,
    handleAddInteraction,
    handleDeleteInteraction,
    isLoading,
  };
}
