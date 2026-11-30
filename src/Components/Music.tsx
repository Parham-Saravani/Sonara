import { View, Text, Pressable, Image } from "react-native-css/components";
import { AudioLines, EllipsisVertical } from "lucide-react-native";
import useCurrentMusic from "@/Store/CurrentMusicStore";
import type { MusicType } from "@/Types/types";
import useAudioContext from "@/Hooks/useAudioContext";
import useThemeStore from "@/Store/ThemeStore";

const Music = ({ uri, detail, asset }: MusicType) => {
  const isActive = useCurrentMusic((state) => state.currentMusic?.uri === uri);
  const { playMusicHander, player, playerStatus } = useAudioContext();
  const theme = useThemeStore((state) => state.theme);
  const setBottomSheetContent = useCurrentMusic(
    (state) => state.setBottomSheetContent,
  );

  return (
    <Pressable
      onPress={() => {
        if (isActive) {
          if (playerStatus.playing) {
            player.pause();
          } else {
            player.play();
          }
        } else {
          playMusicHander({ uri, detail, asset });
        }
      }}
      style={({ pressed }) => ({
        width: "100%",
        height: 70,
        borderRadius: 10,
        paddingInline: 9,
        paddingBlock: 6,
        flexDirection: "row",
        boxShadow:
          theme === "dark" ? "0px 10px 10px , white" : "0px 10px 10px , black",
        justifyContent: "space-between",
        alignItems: "center",
        shadowColor: "red",
        backgroundColor:
          pressed || isActive
            ? theme === "dark"
              ? "rgba(24, 24, 36, 0.3)"
              : "#ffffff"
            : "transparent",
      })}
    >
      <View className="flex-row gap-4.5 items-center">
        {detail.coverArt ? (
          <Image
            source={{ uri: detail.coverArt }}
            className="w-15 h-15 rounded-2xl"
          />
        ) : (
          <View className="rounded-2xl bg-gradient-primary w-15 h-15"></View>
        )}
        <View>
          {detail.title ? (
            <Text
              className={`${isActive ? "text-accent-primary" : theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} w-55 text-[13px] font-Poppins-Medium`}
              numberOfLines={1}
            >
              {detail.title}
            </Text>
          ) : (
            <Text
              className={`${isActive ? "text-accent-primary" : theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} w-55 text-[13px] font-Poppins-Medium`}
              numberOfLines={1}
            >
              Unknown
            </Text>
          )}

          {detail.artist ? (
            <Text
              className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} w-45 text-[11px] font-Poppins-Regular`}
              numberOfLines={1}
            >
              {detail.artist}
            </Text>
          ) : (
            <Text
              className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} w-45 text-[11px] font-Poppins-Regular`}
              numberOfLines={1}
            >
              Unknown artist
            </Text>
          )}
        </View>
      </View>
      <View className="flex-row gap-3 items-center">
        {isActive && <AudioLines size={23} color="#8b5cf6" />}
        <Pressable
          onPress={() =>
            setBottomSheetContent({ detail, uri, asset, isModalVisible: true })
          }
          style={({ pressed }) => ({
            backgroundColor: pressed
              ? theme === "dark"
                ? "#232334"
                : "#e2e2ec"
              : "transparent",
            borderRadius: 7,
            width: 40,
            height: 40,
            justifyContent: "center",
            alignItems: "center",
            paddingBlock: 5,
          })}
        >
          <EllipsisVertical
            size={16}
            color={`${theme === "dark" ? "#fff" : "black"}`}
          />
        </Pressable>
      </View>
    </Pressable>
  );
};

export default Music;
