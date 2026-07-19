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

  useEffect(() => {
    // Guard clause: Make sure Clerk is fully loaded AND we have a valid user
    if (!isLoaded || !userId) return;

    const initializeDashboardData = async () => {
      try {
        injectAuthTokenProvider(getToken);

        await getWeeklyMood();
        await getEnergyByDate();
        await getInteractionAnalysis();
      } catch (error) {
        console.error("Initialization error:", error);
      }
    };

    initializeDashboardData();
  }, [isLoaded, userId, getToken, getWeeklyMood]);

  return (
    <>
      <ToastNotification />
      <RouterProvider router={router} />
    </>
  );
}
