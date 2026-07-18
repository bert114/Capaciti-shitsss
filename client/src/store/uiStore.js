import { create } from "zustand";
import axios from "axios";

let toastTimeout = null;

export const useUi = create((set, get) => ({
  syncStatus: "idle", // "idle" | "syncing" | "success" | "failed"
  errorReason: null,

  visible: false,
  status: "info", // 'success' | 'error' | 'info'
  message: "",

  syncUserWithBackend: async (getToken, user) => {
    // If we've already synced successfully, don't trigger it again
    if (!user) return;

    set({ syncStatus: "syncing", errorReason: null });

    try {
      const token = await getToken();

      await axios.post(
        "http://localhost:3000/api/v1/auth/sync",
        {
          clerkId: user.id,
          email: user.primaryEmailAddress?.emailAddress,
          firstName: user.firstName,
          lastName: user.lastName,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      set({ syncStatus: "success" });
    } catch (error) {
      console.error("Sync barrier failed:", error);
      set({
        syncStatus: "failed",
        errorReason:
          error.response?.data?.error || "Account database sync failed.",
      });
    }
  },

  resetSync: () => set({ syncStatus: "idle", errorReason: null }),

  showToast: (message, status = "success", duration = 4000) => {
    console.log(message);
    if (toastTimeout) clearTimeout(toastTimeout);

    set({ visible: true, message, status });

    toastTimeout = setTimeout(() => {
      get().hideToast();
    }, duration);
  },

  hideToast: () => {
    if (toastTimeout) clearTimeout(toastTimeout);
    set({ visible: false });
  },
}));
