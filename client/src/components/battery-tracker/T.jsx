import { useAuth } from "@clerk/clerk-react";
import { users } from "../../services/user.js";
const API_URL = "http://localhost:3000/api/user/profile";

/**
 * Executes an authenticated HTTP GET request.
 * @param {string} url - The endpoint to target.
 * @param {string} token - The valid JWT access token.
 */

// React UI Component
export function TestLang() {
  const { getToken } = useAuth();

  const handleFetchProfile = async () => {
    try {
      const authToken = await getToken();

      // Guard Clause: Handle unauthenticated state immediately
      if (!authToken) {
        console.error("No active session found. Please log in.");
        return;
      }

      const profileData = await users.injectWithToken(API_URL, authToken);
      console.log("Protected Data Response:", profileData);
    } catch (error) {
      console.error("Error fetching protected data:", error.message || error);
    }
  };

  return <button onClick={handleFetchProfile}>Fetch Secure Data</button>;
}

export default TestLang;
