import PageHeader from "@/Components/PageHeader";
import { Text, View, Pressable } from "react-native-css/components";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import useThemeStore from "@/Store/ThemeStore";
import SettingBox from "@/Components/SettingBox";

const setting = () => {
  const SafeAreaView = styled(RNsafeArea);
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <SafeAreaView
      className={`${theme === "dark" ? "bg-bg-dark-primary" : "bg-bg-light-primary"} flex-1 pt-5 pl-4 pr-4 items-center`}
    >
      <PageHeader>
        <Text
          className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} text-4xl font-bold  content-center font-Poppins-Black`}
        >
          Settings
        </Text>
      </PageHeader>

      <View className="w-full mt-6">
        <SettingBox title="Appearance">
          <View className="flex-row justify-between items-center">
            <Text
              className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} font-Poppins-Regular`}
            >
              Theme
            </Text>
            <View
              className={`${theme === "dark" ? "bg-bg-dark-surface-elevated/20" : "bg-bg-light-surface-elevated/40"} w-40 rounded-full pr-1 pl-1 pt-1 pb-1 gap-1 flex-row items-center`}
            >
              <Pressable
                onPress={() => setTheme("dark")}
                className={`${theme === "dark" ? "bg-accent-light-primary" : "bg-transparent"} flex-1 p-2 rounded-full items-center`}
              >
                <Text
                  className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-dark-muted"}`}
                >
                  Dark
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setTheme("light")}
                className={`${theme === "light" ? "bg-accent-light-primary" : "bg-transparent"} flex-1 p-2 rounded-full items-center`}
              >
                <Text
                  className={`${theme === "light" ? "text-white" : "text-text-dark-muted"}`}
                >
                  Light
                </Text>
              </Pressable>
            </View>
          </View>
        </SettingBox>
      </View>
    </SafeAreaView>
  );
};

export default setting;
