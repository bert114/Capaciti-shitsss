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
