import MiniPlayer from "@/Components/MiniPlayer";
import TabIcon from "@/Components/TabIcon";
import { Tabs } from "expo-router";
import { Library, ListMusic, Settings } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const _layout = () => {
  const insets = useSafeAreaInsets();

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarIconStyle: {
            alignItems: "center",
          },
          tabBarStyle: {
            paddingTop: 8,
            position: "absolute",
            height: 60,
            bottom: insets.bottom,
            borderWidth: 1,
            marginHorizontal: 17,
            borderColor: "#3434484D",
            backgroundColor: "#181824",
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
                <ListMusic color="#fff" />
              </TabIcon>
            ),
          }}
        />
        <Tabs.Screen
          name="favorite"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused}>
                <Library color="#fff" />
              </TabIcon>
            ),
          }}
        />
        <Tabs.Screen
          name="setting"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabIcon focused={focused}>
                <Settings color="#fff" />
              </TabIcon>
            ),
          }}
        />
      </Tabs>
      <MiniPlayer />
    </>
  );
};

export default _layout;
