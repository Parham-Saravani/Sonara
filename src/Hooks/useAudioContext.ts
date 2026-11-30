import { AudioPlayerContext } from "@/Context/AudioPlayer";
import { useContext } from "react";

function useAudioContext() {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    throw new Error("context is not available");
  }
  return {
    player: context.player,
    playerStatus: context.playerStatus,
    playMusicHander: context.playMusicHander,
    moveToPreviousMusic: context.moveToPreviousMusic,
    moveToNextMusic: context.moveToNextMusic,
    createLockScreenPlayer: context.createLockScreenPlayer,
  };
}

export default useAudioContext;
