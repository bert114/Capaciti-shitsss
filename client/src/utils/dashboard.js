import { useDashboardStore } from "../features/dashboard/dashboard.store";
import { useUi } from "../store/uiStore";

export const dispatchModalTrigger = (modalName) => {
  const setModal = useDashboardStore.getState().modal.setModal;

  setModal(modalName);

  const event = new CustomEvent("open-app-modal", {
    detail: { modal: modalName },
  });
  window.dispatchEvent(event);
};

export const toast = (data) => {
  const message = data.message;
  const status = data.success ? "success" : "error";
  const duration = 4000;
  const showToast = useUi.getState().showToast;

  showToast(message, status, duration);
};

export const getEnergyAnalysisMetadata = (score) => {
  if (score > 6)
    return {
      text: `Score: ${score}/10 (Energizing)`,
      class: "energy-badge energy-charged",
    };
  if (score < 5)
    return {
      text: `Score: ${score}/10 (Draining)`,
      class: "energy-badge energy-draining",
    };
  return {
    text: `Score: ${score}/10 (Neutral)`,
    class: "energy-badge energy-neutral",
  };
};

export const validateFields = (payload, setErrors) => {
  const { relationshipCategory, durationMinutes } = payload;
  const activeErrors = {};
  if (!relationshipCategory)
    activeErrors.relationshipCategory = "Please pick a category";
  if (!durationMinutes || parseInt(durationMinutes, 10) <= 0) {
    activeErrors.durationMinutes = "Required";
  }
  setErrors(activeErrors);
  return Object.keys(activeErrors).length === 0;
};

export const RELATIONSHIP_OPTIONS = [
  { label: "Work", emoji: "", value: "Work" },
  { label: "Family", emoji: "", value: "Family" },
  { label: "Friends", emoji: "", value: "Friends" },
  { label: "Partner", emoji: "", value: "Partner" },
];

export const HISTORIC_NAMES_SUGGESTIONS = [
  "Manager",
  "John Doe",
  "Client Meeting",
  "Sarah Jenkins",
  "Dev Team",
];
