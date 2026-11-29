import { Stack } from "expo-router";
import "../../global.css";
import AudioPlayerContext from "@/Context/AudioPlayer";
import { useFonts } from "expo-font";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Poppins-Black": require("../../assets/fonts/Poppins-Black.ttf"),
    "Poppins-Bold": require("../../assets/fonts/Poppins-Bold.ttf"),
    "Poppins-Medium": require("../../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-Regular": require("../../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("../../assets/fonts/Poppins-SemiBold.ttf"),
  });

  return (
    <AudioPlayerContext>
      <Stack screenOptions={{ headerShown: false }} />
    </AudioPlayerContext>
  );
}
