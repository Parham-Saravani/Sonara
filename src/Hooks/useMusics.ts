import useAllMusics from "@/Store/AllMusicsStore";
import { getAudioMetadata } from "@missingcore/audio-metadata";
import { AssetField, MediaType, Query } from "expo-media-library";

function useMusics() {
  const setAllMusics = useAllMusics((state) => state.setAllMusics);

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
    setAllMusics(songs);
    return songs;
  };
  return { takeMusics };
}

export default useMusics;
