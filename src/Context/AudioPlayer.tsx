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

type AudioPlayerContextType = {
  player: AudioPlayer;
  playerStatus: AudioStatus;
  playMusicHander: ({ uri, detail }: MusicType) => void;
};

export const AudioPlayerContext = createContext<AudioPlayerContextType | null>(
  null,
);

const AudioPlayerProvider = ({ children }: { children: ReactNode }) => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const setCurrentMusic = useCurrentMusic((state) => state.setCurrentMusic);
  const player = useAudioPlayer();
  const playerStatus = useAudioPlayerStatus(player);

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
      value={{ player, playerStatus, playMusicHander }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
};

export default AudioPlayerProvider;
