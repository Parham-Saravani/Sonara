import { MusicType } from "@/Types/types";
import { getAudioMetadata } from "@missingcore/audio-metadata";
import { AssetField, MediaType, Query } from "expo-media-library";
import { useEffect, useState } from "react";
import { View } from "react-native";

function useMusics() {
  const [musics, setMusics] = useState<MusicType[]>([]);
  const [allMusics, SetAllMusics] = useState<MusicType[]>([]);

  const takeMusics = async () => {
    const files = await new Query()
      .eq(AssetField.MEDIA_TYPE, MediaType.AUDIO)
      .exe();

    const songs = await Promise.all(
      files.map(async (asset) => {
        const uri = await asset.getUri();
        const data = await getAudioMetadata(uri, ["artist", "name", "artwork"]);
        return { uri: uri, detail: data };
      }),
    );
    setMusics(songs);
    SetAllMusics(songs);
  };
  return { musics, allMusics, setMusics, takeMusics };
}

export default useMusics;
