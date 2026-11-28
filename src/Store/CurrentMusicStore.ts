import { MusicType } from "@/Types/types";
import { Asset } from "expo-media-library";
import { create } from "zustand";

type MusicStore = {
  currentMusic: MusicType | null;
  setCurrentMusic: (music: MusicType) => void;
};
const useCurrentMusic = create<MusicStore>((set) => ({
  currentMusic: null,
  setCurrentMusic: (newMusix: MusicType) => set({ currentMusic: newMusix }),
}));

export default useCurrentMusic;
