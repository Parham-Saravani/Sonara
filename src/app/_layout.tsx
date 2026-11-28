import { SplashScreen, Stack } from "expo-router";
import "../../global.css";
import AudioPlayerContext from "@/Context/AudioPlayer";
import { useEffect, useState } from "react";
import CustomSplashScreen from "@/Components/CustomSplashScreen";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isDone, setIsDone] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      setIsDone(true)
    }, 1500);
  }, []);
  return (
    <AudioPlayerContext>
      {isDone ? (
        <Stack screenOptions={{ headerShown: false }} />
      ) : (
        <CustomSplashScreen />
      )}
    </AudioPlayerContext>
  );
}
