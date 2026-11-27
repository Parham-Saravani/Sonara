import { Stack } from "expo-router";
import "../../global.css";
import AudioPlayerContext from "@/Context/AudioPlayer";

export default function RootLayout() {
  return (
    <AudioPlayerContext>
      <Stack screenOptions={{ headerShown: false }} />
    </AudioPlayerContext>
  );
}
