import { View, Text } from "react-native";
import { createContext, ReactNode, useEffect } from "react";
import {
  AudioPlayer,
  AudioStatus,
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";
import useCurrentMusic from "@/Store/CurrentMusicStore";
import { MusicType } from "@/Types/types";
import useAllMusics from "@/Store/AllMusicsStore";

type AudioPlayerContextType = {
  player: AudioPlayer;
  playerStatus: AudioStatus;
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
  const player = useAudioPlayer();
  const playerStatus = useAudioPlayerStatus(player);
  const allMusics = useAllMusics((state) => state.allMusics);

  useEffect(() => {
    if (playerStatus.didJustFinish) {
      moveToNextMusic();
    }
  }, [playerStatus.didJustFinish]);

  useEffect(() => {
    if (currentMusic) {
      player.replace(currentMusic.uri);
    }
    (async () => {
      await setAudioModeAsync({
        playsInSilentMode: true,
        shouldPlayInBackground: true,
        interruptionMode: "doNotMix",
      });
    })();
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
  const playMusicHander = ({ uri, detail }: MusicType) => {
    setCurrentMusic({ uri, detail });
    player.replace(uri);
    player.play();

    player.setActiveForLockScreen(true, {
      title: currentMusic?.detail.metadata.name,
      artist: currentMusic?.detail.metadata.artist,
    });
  };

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
