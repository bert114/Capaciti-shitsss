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
import AppHeader from "./components/header/header.jsx";
import HeaderMain from "./components/HeaderMain.jsx";
import AppSidebar from "./components/AppSidebar.jsx";
import BatteryStatus from "./components/BatteryStatus.jsx";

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
      <HeaderMain />
      <div className="flex">
        <AppSidebar />
        <BatteryStatus />
      </div>
    </>
  );
}
