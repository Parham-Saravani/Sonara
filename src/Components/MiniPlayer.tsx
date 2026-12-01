import useCurrentMusic from "@/Store/CurrentMusicStore";
import { Play, SkipForward, Pause } from "lucide-react-native";
import { View, Text, Pressable, Image } from "react-native-css/components";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import useAudioContext from "@/Hooks/useAudioContext";
import useThemeStore from "@/Store/ThemeStore";
import { memo, useEffect } from "react";

const MiniPlayer = () => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const insest = useSafeAreaInsets();
  const router = useRouter();
  const { player, playerStatus, moveToNextMusic } = useAudioContext();
  const theme = useThemeStore((state) => state.theme);

  return (
    <Pressable
      onPress={() => router.push("/player")}
      className={`${theme === "dark" ? "bg-bg-dark-surface border-border-dark/30 " : "bg-bg-light-surface border-border-light"} w-100 left-0 right-0 h-18 rounded-2xl absolute p-4 pr-10 flex-row transition-all duration-300 justify-between items-center border`}
      style={{
        bottom: currentMusic ? insest.bottom + 72 : -100,
        marginHorizontal: 21,
      }}
    >
      <View className="flex-row gap-4.5 items-center">
        {currentMusic?.detail.coverArt ? (
          <Image
            source={{ uri: currentMusic?.detail.coverArt }}
            className="w-14 h-14 rounded-2xl"
          />
        ) : (
          <View className="rounded-2xl bg-gradient-primary w-14 h-14"></View>
        )}
        <View>
          {currentMusic?.detail.title ? (
            <Text
              className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} w-50 text-[13px] font-Poppins-Medium`}
              numberOfLines={1}
            >
              {currentMusic?.detail.title}
            </Text>
          ) : (
            <Text
              className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} w-50 text-[13px] font-Poppins-Medium`}
              numberOfLines={1}
            >
              Unknown
            </Text>
          )}
          {currentMusic?.detail.artist ? (
            <Text
              className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-[11px] w-40 font-Poppins-Regular`}
              numberOfLines={1}
            >
              {currentMusic?.detail.artist}
            </Text>
          ) : (
            <Text
              className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-[11px] w-40 font-Poppins-Regular`}
              numberOfLines={1}
            >
              Unknown artist
            </Text>
          )}
        </View>
      </View>
      <View className="flex-row gap-2">
        {playerStatus.playing ? (
          <Pressable
            className="w-10 h-10 justify-center items-center"
            onPress={() => {
              player.pause();
            }}
          >
            <Pause
              size={20}
              color={`${theme === "dark" ? "#fff" : "black"}`}
              fill={`${theme === "dark" ? "#fff" : "black"}`}
            />
          </Pressable>
        ) : (
          <Pressable
            className="w-10 h-10 justify-center items-center"
            onPress={() => {
              player.play();
            }}
          >
            <Play
              size={20}
              color={`${theme === "dark" ? "#fff" : "black"}`}
              fill={`${theme === "dark" ? "#fff" : "black"}`}
            />
          </Pressable>
        )}

        <Pressable
          className="w-10 h-10 justify-center items-center"
          onPress={moveToNextMusic}
        >
          <SkipForward
            size={20}
            fill={`${theme === "dark" ? "#fff" : "black"}`}
            color={`${theme === "dark" ? "#fff" : "black"}`}
          />
        </Pressable>
      </View>
    </Pressable>
  );
};

export default MiniPlayer;
