import { MusicType } from "@/Types/types";
import { Asset } from "expo-media-library";
import { create } from "zustand";

type MusicStore = {
  isPlaying: boolean;
  currentMusic: MusicType | null;
  playMusic: () => void;
  pauseMusic: () => void;
  setCurrentMusic: (music: MusicType) => void;
};
const useCurrentMusic = create<MusicStore>((set) => ({
  isPlaying: false,
  currentMusic: null,
  playMusic: () => set({ isPlaying: true }),
  pauseMusic: () => set({ isPlaying: false }),
  setCurrentMusic: (newMusix: MusicType) => set({ currentMusic: newMusix }),
}));

export default useCurrentMusic;
