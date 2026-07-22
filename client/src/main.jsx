import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import "./scss/main.scss";
import App from "./App.jsx";
import { ClerkProvider } from "@clerk/clerk-react";
import AppHeader from "./components/header/header.jsx";
import HeaderMain from "./components/HeaderMain.jsx";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
console.log("Clerk Publishable Key:", PUBLISHABLE_KEY);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
      <App />
    </ClerkProvider>
  </StrictMode>
);
