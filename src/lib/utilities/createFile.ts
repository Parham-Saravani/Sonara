import { File, Paths } from "expo-file-system";

const createFile = (data: string) => {
  const photoData = data.split(",")[1];
  if (!photoData[1]) return;
  const file = new File(Paths.cache, "current-artwork.jpg");
  file.create({ overwrite: true });
  file.write(photoData, { encoding: "base64" });
  return file.uri;
};
export default createFile;
