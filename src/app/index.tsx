import MiniPlayer from "@/Components/MiniPlayer";
import PageHeader from "@/Components/PageHeader";
import Search from "@/Components/Search";
import { Alert, Text } from "react-native";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import MusicContainer from "@/Components/MusicContainer";
import { useEffect, useState } from "react";
import {
  AssetField,
  MediaType,
  Query,
  requestPermissionsAsync,
} from "expo-media-library";
import { getAudioMetadata } from "@missingcore/audio-metadata";
import { MusicType } from "@/Types/types";
import * as MediaLibrary from "expo-media-library";

export default function Index() {
  const [musics, setMusics] = useState<MusicType[]>([]);
  const [allMusics, SetAllMusics] = useState<MusicType[]>([]);
  const [loading, setLoading] = useState(true);
  const SafeAreaView = styled(RNsafeArea);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions({
    writeOnly: false,
    granularPermissions: ["audio"],
  });

  useEffect(() => {
    (async () => {
      const permission = await requestPermissionsAsync();
      if (permission.granted) {
        const files = await new Query()
          .eq(AssetField.MEDIA_TYPE, MediaType.AUDIO)
          .exe();

        const songs = await Promise.all(
          files.map(async (asset) => {
            const uri = await asset.getUri();
            const data = await getAudioMetadata(uri, [
              "artist",
              "name",
              "artwork",
            ]);
            return { uri: uri, detail: data };
          }),
        );
        setLoading(false);
        setMusics(songs);
        SetAllMusics(songs);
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
      <Search allMusics={allMusics} setMusics={setMusics} />
      {/* <QuickAccess /> */}
      <MusicContainer musics={musics} loading={loading} />

      <MiniPlayer />
    </SafeAreaView>
  );
}
