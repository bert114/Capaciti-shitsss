import { create } from "zustand";

export const useUserStore = create((set, get) => ({
  token: null, 

  setUserToken: (token) => {
    console.log(token);
    set({ token });
  },
}));
