import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ColorSchemeName } from "react-native";

type useThemeType = {
  theme: ColorSchemeName;
  setTheme: (value: "dark" | "light") => void;
};
const useThemeStore = create<useThemeType>()(
  persist(
    (set) => ({
      theme: "light",
      setTheme: (value) => set((state) => ({ theme: value })),
    }),
    {
      name: "theme",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
);
export default useThemeStore;
