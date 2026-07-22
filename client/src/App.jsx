import Dashboard from "./pages/Dashboard.jsx";
import MainLayout from "./pages/MainLayout.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useUserStore } from "./store/user.store.js";
import { useEffect } from "react";
import { useAuth, useUser } from "@clerk/clerk-react";
import injectAuthTokenProvider from "./api/axiosClient.js";
import ToastNotification from "./components/ToastNotification.jsx";
import { fetchWeeklySocialMood } from "./services/dashboard.js";
import useDashboard from "./hooks/useDashboard.jsx";
import { setLoading } from "./utils/ui.js";
import { useUi } from "./store/uiStore.js";
import LoadingSpinner from "./components/mini/LoadingSpinner.jsx";
import HeaderMain from "./components/HeaderMain.jsx";
import AppSidebar from "./components/AppSidebar.jsx";
import BatteryStatus from "./components/BatteryStatus.jsx";
import MoodChart from "./components/dashboard/MoodChart.jsx";
import EnergyFlux from "./components/dashboard/EnergyFlux.jsx";
import AuraOrbNav from "./components/small/AuraOrbNav.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
]);

export default function App() {
  const { getToken, isLoaded, userId } = useAuth();
  const { getWeeklyMood, getEnergyByDate, getInteractionAnalysis } =
    useDashboard();

  const loading = useUi(state => state.loading);

  // useEffect(() => {
  //   if (!isLoaded || !userId) return;

  //   const initializeDashboardData = async () => {
  //     setLoading();
  //     try {
  //       injectAuthTokenProvider(getToken);

  //       const [mood, energy, interactions] = await Promise.all([
  //         getWeeklyMood(),
  //         getEnergyByDate(),
  //         getInteractionAnalysis(),
  //       ]);
  //     } catch (error) {
  //       console.error("Initialization error:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   initializeDashboardData();
  // }, [isLoaded, userId, getToken, getWeeklyMood]);

  // if (loading) {
  //   return <LoadingSpinner />;
  // }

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
                <MoodChart />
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
