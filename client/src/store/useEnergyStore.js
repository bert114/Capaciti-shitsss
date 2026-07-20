import { create } from "zustand";

export const useEnergyStore = create((set, get) => ({
  battery: 85, 
  mood: "Focused", 
  burnoutRisk: 12,
}));
