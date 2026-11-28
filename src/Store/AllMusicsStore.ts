import { MusicType } from "@/Types/types";
import { create } from "zustand";

type AllMusicsStoreType = {
  allMusics: MusicType[] | null;
  setAllMusics: (musics: MusicType[]) => void;
};
const useAllMusics = create<AllMusicsStoreType>((set) => ({
  allMusics: null,
  setAllMusics: (musics) => set({ allMusics: musics }),
}));

export default useAllMusics;
