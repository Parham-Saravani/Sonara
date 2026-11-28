import { MusicType } from "@/Types/types";
import { create } from "zustand";

type AllMusicsStoreType = {
  allMusics: MusicType[] | null;
  setAllMusics: (musics: MusicType[]) => void;
  loading: boolean;
  setLoading: (loadingStatus: boolean) => void;
};
const useAllMusics = create<AllMusicsStoreType>((set) => ({
  allMusics: null,
  setAllMusics: (musics) => set({ allMusics: musics }),
  loading: false,
  setLoading: (loadingStatus) => set((state) => ({ loading: loadingStatus })),
}));

export default useAllMusics;
