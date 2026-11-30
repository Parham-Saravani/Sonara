import type { Asset } from "expo-media-library";
import type { AudioInfoResult } from "react-native-nitro-media-metadata";

export type MusicType = {
  uri: string;
  detail: AudioInfoResult;
  asset: Asset;
};

export type ModalContentType = {
  uri: string | null;
  asset: Asset | null;
  isModalVisible: boolean;
  detail: AudioInfoResult | null;
};
