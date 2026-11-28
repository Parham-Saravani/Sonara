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

type AudioPlayerContextType = {
  player: AudioPlayer;
  playerStatus: AudioStatus;
  playMusicHander: () => void;
};

export const AudioPlayerContext = createContext<AudioPlayerContextType | null>(
  null,
);

const AudioPlayerProvider = ({ children }: { children: ReactNode }) => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const player = useAudioPlayer(currentMusic?.uri);
  const playerStatus = useAudioPlayerStatus(player);

  useEffect(() => {
    (async () => {
      await setAudioModeAsync({
        playsInSilentMode: true,
        shouldPlayInBackground: true,
        interruptionMode: "doNotMix",
      });
    })();
  }, []);

  const playMusicHander = () => {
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
