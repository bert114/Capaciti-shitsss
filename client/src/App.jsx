import MainLayout from "./pages/MainLayout.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useUserStore } from "./store/user.store.js";
import { useEffect, useState } from "react";
import { useAuth, useUser } from "@clerk/clerk-react";
import injectAuthTokenProvider from "./api/axiosClient.js";
import ToastNotification from "./components/ToastNotification.jsx";
import { initializedDb } from "./services/dashboard.js";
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
import DashboardPage from "./pages/DashboardPage.jsx";
import { getDashboardData } from "./features/dashboard/dashboard.service.js";
import { useModal } from "./features/hooks/useModal.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
    ],
  },
]);

export default function App() {
  const { getToken, isLoaded, userId } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;

    if (!userId) {
      setLoading(false);
      return;
    }

    injectAuthTokenProvider(getToken);

    async function initializeDashboard() {
      try {
        await getDashboardData();
      } catch (err) {
        console.error("Failed to initialize dashboard:", err);
      } finally {
        setLoading(false);
      }
    }

    initializeDashboard();
  }, [isLoaded, userId, getToken]);

  // if (!isLoaded || loading) return <LoadingSpinner />;

  return (
    <>
      <ToastNotification />
      <RouterProvider router={router} />
    </>
  );
}
