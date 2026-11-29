import BottomSheet from "@/Components/BottomSheet";
import MiniPlayer from "@/Components/MiniPlayer";
import TabIcon from "@/Components/TabIcon";
import useThemeStore from "@/Store/ThemeStore";
import { Tabs } from "expo-router";
import { Library, ListMusic, Settings } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const _layout = () => {
  const insets = useSafeAreaInsets();
  const theme = useThemeStore((state) => state.theme);

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarIconStyle: {
            alignItems: "center",
          },
          tabBarStyle: {
            width: 350,
            paddingTop: 8,
            position: "absolute",
            shadowColor: "transparent",
            height: 60,
            bottom: insets.bottom + 7,
            borderWidth: 1,
            marginHorizontal: 17,
            borderColor: theme === "dark" ? "#3434484D" : "#e2e2ec",
            backgroundColor: theme === "dark" ? "#181824" : "#ffffff",
            borderRadius: 15,
            borderTopWidth: 1,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused}>
                <ListMusic
                  size={20}
                  color={`${theme === "dark" ? "#fff" : focused ? "#fff" : "black"}`}
                />
              </TabIcon>
            ),
          }}
        />
        <Tabs.Screen
          name="favorite"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused}>
                <Library
                  size={20}
                  color={`${theme === "dark" ? "#fff" : focused ? "#fff" : "black"}`}
                />
              </TabIcon>
            ),
          }}
        />
        <Tabs.Screen
          name="setting"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused}>
                <Settings
                  size={20}
                  color={`${theme === "dark" ? "#fff" : focused ? "#fff" : "black"}`}
                />
              </TabIcon>
            ),
          }}
        />
      </Tabs>
      <MiniPlayer />
      <BottomSheet />
    </>
  );
};

export default _layout;
