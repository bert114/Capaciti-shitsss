// components/SyncGateway.jsx
import React, { useEffect } from "react";
import { useAuth, useUser, SignOutButton } from "@clerk/clerk-react";
import LoadingSpinner from "./mini/LoadingSpinner.jsx";
import { useUi } from "../store/uiStore.js";

export default function SyncGateway({ children }) {
  const { getToken } = useAuth();
  const { user, isLoaded: isUserLoaded } = useUser();

  const syncStatus = useUi((state) => state.syncStatus);
  const errorReason = useUi((state) => state.errorReason);
  const syncUserWithBackend = useUi((state) => state.syncUserWithBackend);
  const resetSync = useUi((state) => state.resetSync);

  useEffect(() => {
    if (isUserLoaded && user && syncStatus === "idle") {
      syncUserWithBackend(getToken, user);
    }
  }, [isUserLoaded, user, getToken, syncStatus, syncUserWithBackend]);

  // 1. Still syncing with PostgreSQL
  if (syncStatus === "syncing" || syncStatus === "idle") {
    return (
      <div className="loading-fullscreen">
        <LoadingSpinner />
      </div>
    );
  }

  // 2. Security Failure: Render lockdown UI instead of the dashboard grid
  if (syncStatus === "failed") {
    return (
      <div className="emergency-fallback-container">
        <div className="auth-fallback error-state">
          <h2>⚠️ Session Protection Warning</h2>
          <p>{errorReason}</p>
          <div className="lockdown-actions">
            <button
              onClick={() => syncUserWithBackend(getToken, user)}
              className="retry-btn"
            >
              Retry Sync
            </button>
            <SignOutButton
              signOutCallback={() => {
                resetSync();
                window.location.reload();
              }}
            >
              <button className="logout-btn">Log Out</button>
            </SignOutButton>
          </div>
        </div>
      </div>
    );
  }

  // 3. Success: Render children safely
  return children;
}
