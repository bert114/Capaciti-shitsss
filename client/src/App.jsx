import React, { useEffect } from "react";
import {
  SignedIn,
  SignedOut,
  SignIn,
  SignInButton,
  SignUpButton,
  useAuth,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import BatteryStatus from "./components/BatteryStatus.jsx";
import AppHeader from "./components/header/Header.jsx";
import LoadingSpinner from "./components/mini/LoadingSpinner.jsx";
import SyncGateway from "./components/SyncGateway.jsx";
import InteractionTracker from "./components/InteractionTracker.jsx";
import ToastNotification from "./components/ToastNotification.jsx";
import Dashboard from "./components/Dashboard.jsx";
import useDashboard from "./hooks/useDashboard.jsx";

/**
 * Clean UI Header to handle authentication status displays.
 */

export default function App() {
  const { isLoaded, getToken, isSignedIn } = useAuth();
  const { getDashboardData } = useDashboard();

  useEffect(() => {
    if (!isSignedIn) return;

    getDashboardData();
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <div className="loading-fullscreen">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="app-container">
      <ToastNotification />
      <AppHeader />

      <main className="app-main">
        {/* Render application core layout under wrapper states */}
        <SignedIn>
          <SyncGateway>
            <div className="dashboard-grid">
              <Dashboard />
              <BatteryStatus />
              <InteractionTracker />
            </div>
          </SyncGateway>
        </SignedIn>

        <SignedOut>
          <div className="auth-fallback">
            <h2>
              Please log in or register to access your core balance status.
            </h2>
            <p>
              Your data stays completely isolated and encrypted securely via
              standard token schemas.
            </p>
          </div>
        </SignedOut>
      </main>
    </div>
  );
}
