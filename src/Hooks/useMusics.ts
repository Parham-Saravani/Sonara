import useAllMusics from "@/Store/AllMusicsStore";
import { MusicType } from "@/Types/types";
import { AssetField, MediaType, Query } from "expo-media-library";
import { getAudioInfoAsync } from "react-native-nitro-media-metadata";

function useMusics() {
  const setAllMusics = useAllMusics((state) => state.setAllMusics);
  const setLoading = useAllMusics((state) => state.setLoading);

  const takeMusics = async (): Promise<MusicType[]> => {
    setLoading(true);
    const files = await new Query()
      .eq(AssetField.MEDIA_TYPE, MediaType.AUDIO)
      .exe();

    const songs: MusicType[] = [];
    for (let asset of files) {
      const uri = await asset.getUri();
      const data = await getAudioInfoAsync(uri, {});
      songs.push({ uri: uri, detail: data, asset });
    }
    setAllMusics(songs);
    setLoading(false);
    return songs.reverse();
  };
  return { takeMusics };
}

export default useMusics;
