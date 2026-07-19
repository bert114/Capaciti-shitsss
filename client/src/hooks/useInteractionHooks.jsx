import React from "react";
import { useState } from "react";
import {
  dispatchModalTrigger,
  getEnergyAnalysisMetadata,
} from "../utils/dashboard";
import apiClient from "../api/axiosClient";
import { insertLogs } from "../services/logs";
import { useUi } from "../store/uiStore.js";
import { getEnergyFlux } from "../services/dashboard.js";

function useInteractionHooks() {
  const showToast = useUi((state) => state.showToast);
  const [payload, setPayload] = useState({});
  const [errors, setErrors] = useState({});

  const changeValue = (e, key) => {
    const value = e.target?.value || e;

    if (!value) return;

    setPayload((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleFormSubmission = async (event) => {
    event.preventDefault();

    const { success, response } = await insertLogs(payload);

    let state = success ? "success" : "error";

    await getEnergyFlux();

    if (success) {
      dispatchModalTrigger("close");
    }

    showToast(response.message, state);
  };

  const currentEnergyMeta = getEnergyAnalysisMetadata(payload.drainScore);

  return {
    changeValue,
    handleFormSubmission,
    getEnergyAnalysisMetadata,
    currentEnergyMeta,
    errors,
    payload,
    currentEnergyMeta,
  };
}

export default useInteractionHooks;
