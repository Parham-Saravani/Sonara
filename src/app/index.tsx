import MiniPlayer from "@/Components/MiniPlayer";
import PageHeader from "@/Components/PageHeader";
import Search from "@/Components/Search";
import { Alert, Text } from "react-native";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import MusicContainer from "@/Components/MusicContainer";
import { useEffect, useState } from "react";
import { requestPermissionsAsync } from "expo-media-library";
import * as MediaLibrary from "expo-media-library";
import useMusics from "@/Hooks/useMusics";

export default function Index() {
  const [loading, setLoading] = useState(true);
  const SafeAreaView = styled(RNsafeArea);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions({
    writeOnly: false,
    granularPermissions: ["audio"],
  });
  const { musics, allMusics, takeMusics } = useMusics();

  useEffect(() => {
    (async () => {
      const permission = await requestPermission();
      if (permission.granted) {
        await takeMusics();
        setLoading(false);
      } else {
        Alert.alert(
          "Permission denied",
          "You cannot access your media library.",
        );
      }
    })();
  }, []);
  return (
    <SafeAreaView className="relative bg-bg-primary flex-1 pt-5 pl-4 pr-4 items-center">
      <PageHeader>
        <Text className="text-text-primary text-4xl font-bold  content-center ">
          All Songs
        </Text>
      </PageHeader>
      <Search allMusics={allMusics} />
      {/* <QuickAccess /> */}
      <MusicContainer
        setLoading={setLoading}
        musics={musics}
        loading={loading}
      />

      <MiniPlayer />
    </SafeAreaView>
  );
}
