import React, { useEffect } from "react";
import Dashboard from "../features/dashboard/Dashboard.jsx";
import HeaderMain from "../components/HeaderMain.jsx";
import AppSidebar from "../components/AppSidebar.jsx";
import MoodChart from "../components/dashboard/MoodChart.jsx";
import EnergyFlux from "../components/dashboard/EnergyFlux.jsx";
import AuraOrbNav from "../components/small/AuraOrbNav.jsx";
import BatteryStatus from "../components/BatteryStatus.jsx";
import { useDashboardStore } from "../features/dashboard/dashboard.store.js";

function DashboardPage() {
  const moodStability = useDashboardStore(
    (state) => state.data.moodStability?.trend,
  );

  useEffect(() => {
    //console.log(moodStability);
  }, [moodStability]);

  return (
    <>
      <div className="dashboard-layout">
        {/* Fixed Top Header */}
        <HeaderMain />

        <div className="dashboard-layout__body">
          {/* Sidebar */}
          <AppSidebar />

          {/* Scrollable Main Content View */}
          <main className="dashboard-layout__content">
            <div className="dashboard-layout__grid">
              {/* Top Row: Gauge (1 col) + Weekly Chart (2 cols) */}
              <div className="dashboard-layout__col-battery">
                <BatteryStatus />
              </div>

              <div className="dashboard-layout__col-mood">
                <MoodChart data={moodStability} />
              </div>

              {/* Bottom Row: Full-width Energy Flux Widget */}
              <div className="dashboard-layout__col-flux">
                <EnergyFlux />
              </div>
            </div>
          </main>
        </div>

        {/* Floating Bottom Nav */}
        <AuraOrbNav />
      </div>
    </>
  );
}

export default DashboardPage;
