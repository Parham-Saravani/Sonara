import { createContext, ReactNode, useEffect } from "react";
import {
  AudioPlaylist,
  AudioPlaylistStatus,
  setAudioModeAsync,
  useAudioPlaylist,
  useAudioPlaylistStatus,
} from "expo-audio";
import useCurrentMusic from "@/Store/CurrentMusicStore";
import { MusicType } from "@/Types/types";
import useAllMusics from "@/Store/AllMusicsStore";
import createFile from "@/lib/utilities/createFile";

type AudioPlayerContextType = {
  player: AudioPlaylist;
  playerStatus: AudioPlaylistStatus;
  playMusicHander: ({ uri, detail }: MusicType) => void;
};

export const AudioPlayerContext = createContext<AudioPlayerContextType | null>(
  null,
);

const AudioPlayerProvider = ({ children }: { children: ReactNode }) => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const setCurrentMusic = useCurrentMusic((state) => state.setCurrentMusic);
  const allMusics = useAllMusics((state) => state.allMusics);
  const allMusicsAddress = allMusics?.map((item) => item.uri);
  const player = useAudioPlaylist({ sources: allMusicsAddress, loop: "all" });
  const playerStatus = useAudioPlaylistStatus(player);

  //! activate inBackgroundPlayer
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: "doNotMix",
    });
  }, []);

  useEffect(() => {
    if (allMusics) {
      setCurrentMusic(allMusics[playerStatus.currentIndex]);
    }
  }, [playerStatus.currentIndex]);

  useEffect(() => {
    if (currentMusic) {
      (async () => {
        const coverUri = await createFile(currentMusic?.detail.coverArt!);
        player.setActiveForLockScreen(true, {
          title: currentMusic.detail.title || "Unknown",
          artist: currentMusic.detail.artist || "Unknown",
          artworkUrl: coverUri,
        });
      })();
    }
  }, [currentMusic]);

  const playMusicHander = ({ uri, detail, asset }: MusicType) => {
    setCurrentMusic({ uri, detail, asset });
    const musicIndex = allMusics?.findIndex((item) => item.uri === uri);
    console.log(musicIndex);
    if (musicIndex !== -1) {
      player.skipTo(musicIndex!);
      player.play();
    }
  };

  return (
    <AudioPlayerContext.Provider
      value={{
        player,
        playerStatus,
        playMusicHander,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
};

export default AudioPlayerProvider;
