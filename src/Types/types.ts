import { MetadataResponse } from "@missingcore/audio-metadata";

export type MusicType = {
  uri: string;
  detail: MetadataResponse<("name" | "artist" | "artwork")[]>;
};
