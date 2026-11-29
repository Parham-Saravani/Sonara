import { Stack, useTheme } from "expo-router";
import "../../global.css";
import AudioPlayerContext from "@/Context/AudioPlayer";
import { useFonts } from "expo-font";
import { Alert } from "react-native-css/components";
import { useEffect, useState } from "react";
import useMusics from "@/Hooks/useMusics";
import useAllMusics from "@/Store/AllMusicsStore";
import { requestPermissionsAsync } from "expo-media-library";
import * as MediaLibrary from "expo-media-library";
import { useColorScheme } from "react-native";
import useThemeStore from "@/Store/ThemeStore";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const setTheme = useThemeStore((state) => state.setTheme);
  const theme = useThemeStore((state) => state.theme);

  const [loaded, error] = useFonts({
    "Poppins-Black": require("../../assets/fonts/Poppins-Black.ttf"),
    "Poppins-Bold": require("../../assets/fonts/Poppins-Bold.ttf"),
    "Poppins-Medium": require("../../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-Regular": require("../../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("../../assets/fonts/Poppins-SemiBold.ttf"),
  });

  const { takeMusics } = useMusics();
  const setAllMusics = useAllMusics((state) => state.setAllMusics);
  const [_, requestPermission] = MediaLibrary.usePermissions({
    writeOnly: false,
    granularPermissions: ["audio"],
  });

  useEffect(() => {
    (async () => {
      try {
        requestPermissionsAsync();
        const permission = await requestPermission();
        if (!permission.granted) {
          return;
        }
        const musics = await takeMusics();
        setAllMusics(musics);
      } catch (error) {
        Alert.alert(String(error));
      }
    })();
  }, []);

  useEffect(() => {
    if (colorScheme && !theme) {
      setTheme(colorScheme);
    }
  }, [colorScheme]);

  return (
    <AudioPlayerContext>
      <Stack screenOptions={{ headerShown: false }} />
    </AudioPlayerContext>
  );
}
