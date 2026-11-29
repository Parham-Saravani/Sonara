import useThemeStore from "@/Store/ThemeStore";
import { View, Text } from "react-native-css/components";

const SkeletonMusic = () => {
  const theme = useThemeStore((state) => state.theme);

  return (
    <View className="w-full h-20 rounded-xl pt-1.5 pb-1.5 pr-2 pl-2 flex-row justify-between items-center">
      <View className="flex-row gap-4.5 items-center">
        <View
          className={`rounded-2xl ${theme === "dark" ? "bg-gray-700" : "bg-gray-300"} animate-pulse w-15 h-15`}
        ></View>
        <View className="gap-2">
          <Text
            className={`text-text-primary  h-4 w-50 ${theme === "dark" ? "bg-gray-700" : "bg-gray-300"} animate-pulse rounded-lg`}
          ></Text>
          <Text
            className={`text-text-secondary h-4  w-30 ${theme === "dark" ? "bg-gray-700" : "bg-gray-300"} animate-pulse rounded-lg`}
          ></Text>
        </View>
      </View>
      <View
        className={`rounded-xl w-7 h-7 ${theme === "dark" ? "bg-gray-700" : "bg-gray-300"} animate-pulse`}
      ></View>
    </View>
  );
};

export default SkeletonMusic;
