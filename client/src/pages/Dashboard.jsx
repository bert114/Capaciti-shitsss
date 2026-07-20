import React, { useEffect, useState } from "react";
import BatteryStatus from "../components/BatteryStatus.jsx";
import FloatQuickActions from "../components/FloatQuickActions.jsx";
import SocialInteractions from "../components/SocialInteractions.jsx";
import MoodTrend from "../components/MoodTrend.jsx";
import useDashboard from "../hooks/useDashboard.jsx";
import SocialInteractionModal from "../components/LogForm.jsx";
import MinimalModal from "../components/LogForm.jsx";
import InteractionFields from "../components/InteractionFields.jsx";
import DailyCheckInModal from "../components/UpdateStats.jsx";
import { useUi } from "../store/uiStore.js";
import LoadingSpinner from "../components/mini/LoadingSpinner.jsx";
import { useUser } from "@clerk/clerk-react";

function Dashboard() {
  const { activeModal } = useDashboard();

  return (
    <>
      <BatteryStatus />
      <div className="flex ">
        <MoodTrend />
        <SocialInteractions />
      </div>
      <FloatQuickActions />

      {activeModal === "chat" && (
        <MinimalModal>
          <InteractionFields />
        </MinimalModal>
      )}

      {activeModal === "mood" && (
        <MinimalModal>
          <DailyCheckInModal />
        </MinimalModal>
      )}
    </>
  );
}

export default Dashboard;
