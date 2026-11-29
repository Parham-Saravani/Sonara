import { ModalContentType, MusicType } from "@/Types/types";
import { create } from "zustand";

type MusicStore = {
  currentMusic: MusicType | null;
  bottomSheetContent: ModalContentType;
  setCurrentMusic: (music: MusicType | null) => void;
  setBottomSheetContent: (data: ModalContentType) => void;
};
const useCurrentMusic = create<MusicStore>((set) => ({
  currentMusic: null,
  bottomSheetContent: {
    uri: null,
    detail: null,
    isModalVisible: false,
    asset: null,
  },
  setBottomSheetContent: (data) => set({ bottomSheetContent: data }),
  setCurrentMusic: (newMusix: MusicType | null) =>
    set({ currentMusic: newMusix }),
}));

export default useCurrentMusic;
