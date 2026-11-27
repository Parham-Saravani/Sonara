import { FlatList, Alert, View, Text, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import Music from "@/Components/Music";
import * as MediaLibrary from "expo-media-library";
import { Query, AssetField, MediaType } from "expo-media-library";
import {
  getAudioMetadata,
  MetadataResponse,
} from "@missingcore/audio-metadata";
import { MusicType } from "@/Types/types";
import SkeletonMusic from "./SkeletonMusic";

const MusicContainer = () => {
  const [musics, setMusics] = useState<MusicType[]>([]);
  const [loading, setLoading] = useState(true);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions({
    writeOnly: false,
    granularPermissions: ["audio"],
  });

  useEffect(() => {
    (async () => {
      const permission = await requestPermission();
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
      } else {
        Alert.alert(
          "Permission denied",
          "You cannot access your media library.",
        );
      }
    })();
  }, []);
  if (loading) {
    return (
      <FlatList
        style={{ marginTop: 10 }}
        data={Array.from({ length: 9 })}
        renderItem={({ item }) => <SkeletonMusic />}
      ></FlatList>
    );
  }
  return musics.length !== 0 ? (
    <FlatList
      showsVerticalScrollIndicator={false}
      style={{ width: "100%" }}
      contentContainerStyle={{ paddingBottom: 70 }}
      data={musics}
      renderItem={({ item }) => <Music {...item} />}
      keyExtractor={(item, index) => item.uri.toString()}
      className="mt-6 pb-20"
    ></FlatList>
  ) : (
    <View className="flex-1 justify-center items-center">
      <Text className="text-7xl text-white">no music found</Text>
    </View>
  );
};

export default MusicContainer;
