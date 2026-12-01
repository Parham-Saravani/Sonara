import { File, Paths } from "expo-file-system";
import { Asset } from "expo-asset";

const createFile = async (data: string) => {
  if (data) {
    const photoData = data.split(",")[1];
    if (!photoData[1]) return;
    const file = new File(Paths.cache, "current-artwork.jpg");
    file.create({ overwrite: true });
    file.write(photoData, { encoding: "base64" });
    return file.uri;
  }

  const artWork = Asset.fromModule(require("@/assets/images/appIcon.png"));
  await artWork.downloadAsync();
  return artWork.uri;
};
export default createFile;
