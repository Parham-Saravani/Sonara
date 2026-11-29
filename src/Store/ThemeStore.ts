import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type useThemeType = {
  theme: string;
  setTheme: (value: "dark" | "light") => void;
};
const useTheme = create<useThemeType>()(
  persist(
    (set) => ({
      theme: "light",
      setTheme: (value) => set((state) => ({ theme: state.theme })),
    }),
    {
      name: "theme",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
);
export default useTheme;
