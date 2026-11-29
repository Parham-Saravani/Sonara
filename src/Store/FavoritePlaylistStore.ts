import { MusicType } from "@/Types/types";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type FavoriteMusicsType = {
  favoriteMusics: MusicType[];
  addToFavorite: (music: MusicType) => void;
  removeFromFavoriteMusic: (music: MusicType) => void;
};
const useFavoritePlaylist = create<FavoriteMusicsType>()(
  persist(
    (set) => ({
      favoriteMusics: [],
      addToFavorite: (music: MusicType) =>
        set((state) => ({
          favoriteMusics: state.favoriteMusics.some(
            (currentMusic) => currentMusic.uri === music.uri,
          )
            ? state.favoriteMusics
            : [...state.favoriteMusics, music],
        })),
      removeFromFavoriteMusic: (deleteMusic: MusicType) =>
        set((state) => ({
          favoriteMusics: state.favoriteMusics.filter(
            (music) => music.uri !== deleteMusic.uri,
          ),
        })),
    }),
    {
      name: "favorite-musics",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ favoriteMusics: state.favoriteMusics }),
    },
  ),
);

export default useFavoritePlaylist;
