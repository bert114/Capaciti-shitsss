import { create } from "zustand";

export const useUserStore = create((set, get) => ({
  token: null, // or token: '', or token: undefined

  setUserToken: (token) => {
    console.log(token);
    set({ token });
  },
}));
