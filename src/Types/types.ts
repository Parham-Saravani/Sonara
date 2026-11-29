import { MetadataResponse } from "@missingcore/audio-metadata";
import type { Asset } from "expo-media-library";

export type MusicType = {
  uri: string;
  detail: MetadataResponse<("name" | "artist" | "artwork")[]>;
  asset: Asset;
};

export type ModalContentType = {
  uri: string | null;
  asset: Asset | null;
  isModalVisible: boolean;
  detail: MetadataResponse<("name" | "artist" | "artwork")[]> | null;
};
