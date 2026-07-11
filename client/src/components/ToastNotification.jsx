import React, { useState, useEffect } from "react";
import { X, CheckCircle, AlertCircle } from "lucide-react";
import { useLogStore } from "../store/userLogStore.js";

const TOAST_DURATION_MS = 4000;

// Pure function to determine notification payload based on global store status
const deriveToastFromStore = (error, toastMessage) => {
  if (error) {
    return { message: error, type: "error" };
  }
  if (toastMessage) {
    return { message: toastMessage, type: "success" };
  }
  return null;
};

// Stateless Sub-component for Toast Visual Representation (SRP)
function ToastNotification({ toast, onDismiss }) {
  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div className="toast-container">
      {isSuccess ? (
        <CheckCircle className="toast-icon success" />
      ) : (
        <AlertCircle className="toast-icon error" />
      )}

      <p className="toast-text">{toast.message}</p>

      <button
        onClick={onDismiss}
        className="toast-close-btn"
        aria-label="Close notification"
      >
        <X className="toast-close-icon" />
      </button>
    </div>
  );
}

// Main Provider component
export function ToastProvider({ children }) {
  const { toastMessage, error } = useLogStore();
  const [activeToast, setActiveToast] = useState(null);

  useEffect(() => {
    const incomingToast = deriveToastFromStore(error, toastMessage);

    // Guard Clause: Exit early if there's no state change to process
    if (!incomingToast) return;

    setActiveToast(incomingToast);

    const dismissTimer = setTimeout(() => {
      setActiveToast(null);
    }, TOAST_DURATION_MS);

    return () => clearTimeout(dismissTimer);
  }, [toastMessage, error]);

  const handleDismiss = () => setActiveToast(null);

  return (
    <div className="relative min-h-screen">
      {children}
      <ToastNotification toast={activeToast} onDismiss={handleDismiss} />
    </div>
  );
}
