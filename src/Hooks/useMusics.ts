import useAllMusics from "@/Store/AllMusicsStore";
import { MusicType } from "@/Types/types";
import { getAudioMetadata } from "@missingcore/audio-metadata";
import { AssetField, MediaType, Query } from "expo-media-library";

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
      const data = await getAudioMetadata(uri, ["artist", "name", "artwork"]);
      songs.push({ uri: uri, detail: data, asset });
    }
    setAllMusics(songs);
    setLoading(false);
    return songs;
  };
  return { takeMusics };
}

export default useMusics;
