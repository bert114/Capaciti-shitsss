import {
  RedirectToSignUp,
  SignInButton,
  useAuth,
  UserAvatar,
  UserButton,
  UserProfile,
  useUser,
} from "@clerk/clerk-react";
import "./App.css";
import { BatteryStatusCard } from "./components/battery-tracker/BatteryStatusCard.jsx";
import TestLang from "./components/battery-tracker/T.jsx";
import { BatteryTrackerDashboard } from "./pages/Dashboard.jsx";
import { useEffect } from "react";
import axios from "axios";

function App() {
  const { isSignedIn, isLoaded, user } = useUser();
  const { getToken } = useAuth();

  useEffect(() => {
    // Only run the logic if the user is successfully signed in
    if (!isSignedIn) return;

    const registerUserIfNeeded = async () => {
      try {
        // 2. Fetch the JWT token from Clerk
        const token = await getToken();

        // 3. Send the POST request to your backend with the Bearer token
        const response = await axios.post(
          "http://localhost:3000/api/user/login",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        console.log("Registration check complete:", response.data);
      } catch (error) {
        console.error("Error registering user:", error);
      }
    };

    registerUserIfNeeded();
  }, [isSignedIn, getToken]);

  return isLoaded && isSignedIn ? (
    <UserButton />
  ) : (
    <SignInButton mode="modal" />
  );
}

export default App;
