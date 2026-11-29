import useThemeStore from "@/Store/ThemeStore";
import { ReactNode } from "react";
import { View, Text } from "react-native-css/components";

type SettingBoxProps = {
  title: string;
  children: ReactNode;
};
const SettingBox = ({ title, children }: SettingBoxProps) => {
  const theme = useThemeStore((state) => state.theme);

  return (
    <>
      <Text
        className={`text-md font-Poppins-Medium ${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"}`}
      >
        {title}
      </Text>
      <View
        className={`p-4 w-full ${theme === "dark" ? "border-border-dark/20 bg-bg-dark-surface/20" : "bg-bg-light-surface border-border-light"} border rounded-2xl mt-1.5`}
      >
        {children}
      </View>
    </>
  );
};

export default SettingBox;
