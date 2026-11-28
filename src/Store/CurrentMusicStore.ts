import { MusicType } from "@/Types/types";
import { create } from "zustand";

type MusicStore = {
  currentMusic: MusicType | null;
  setCurrentMusic: (music: MusicType | null) => void;
};
const useCurrentMusic = create<MusicStore>((set) => ({
  currentMusic: null,
  setCurrentMusic: (newMusix: MusicType | null) =>
    set({ currentMusic: newMusix }),
}));

export default useCurrentMusic;
