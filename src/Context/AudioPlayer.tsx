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
  moveToPreviousMusic: () => void;
  moveToNextMusic: () => void;
};

export const AudioPlayerContext = createContext<AudioPlayerContextType | null>(
  null,
);

const AudioPlayerProvider = ({ children }: { children: ReactNode }) => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const setCurrentMusic = useCurrentMusic((state) => state.setCurrentMusic);

  const allMusics = useAllMusics((state) => state.allMusics);
  const allMusicsAddress = allMusics?.map((item) => item.uri);
  const player = useAudioPlaylist({
    sources: allMusicsAddress,
    loop: "all",
  });
  const playerStatus = useAudioPlaylistStatus(player);

  useEffect(() => {
    if (allMusics) {
      setCurrentMusic({ ...allMusics[playerStatus.currentIndex] });
    }
  }, [playerStatus.currentIndex]);

  //! activate inBackground audio playing
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: "doNotMix",
    });
  }, []);

  const moveToPreviousMusic = () => {
    const currentMusicIndex = allMusics?.findIndex(
      (music) => music.uri === currentMusic?.uri,
    );
    const previousMusic = allMusics?.[currentMusicIndex! - 1];
    if (previousMusic) {
      playMusicHander({ ...previousMusic });
    } else {
      const lastMusic = allMusics?.[allMusics.length - 1];
      playMusicHander({ ...lastMusic! });
    }
  };
  const moveToNextMusic = () => {
    const currentMusicIndex = allMusics?.findIndex(
      (music) => music.uri === currentMusic?.uri,
    );
    const nextMusic = allMusics?.[currentMusicIndex! + 1];
    if (nextMusic) {
      playMusicHander({ ...nextMusic });
    } else {
      const firstMusic = allMusics?.[0];
      playMusicHander({ ...firstMusic! });
    }
  };

  const playMusicHander = ({ uri, detail, asset }: MusicType) => {
    setCurrentMusic({ uri, detail, asset });
    const musicIndex = allMusics?.findIndex((item) => item.uri === uri);
    if (musicIndex) {
      player.skipTo(musicIndex);
      player.play();
    }
  };

  useEffect(() => {
    (async () => {
      if (currentMusic) {
        const coverUri = await createFile(currentMusic?.detail.coverArt!);
        player.setActiveForLockScreen(true, {
          title: currentMusic.detail.title  || "Unknown",
          artist: currentMusic.detail.artist || "Unknown",
          artworkUrl: coverUri,
        });
      }
    })();
  }, [currentMusic]);

  return (
    <AudioPlayerContext.Provider
      value={{
        player,
        playerStatus,
        playMusicHander,
        moveToPreviousMusic,
        moveToNextMusic,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
};

export default AudioPlayerProvider;
