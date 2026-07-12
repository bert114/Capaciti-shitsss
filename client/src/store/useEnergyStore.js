import { create } from "zustand";

export const useEnergyStore = create((set, get) => ({
  battery: 85, // Remaining energy percentage
  mood: "Focused", // Current qualitative mental state
  burnoutRisk: 12,
}));
