import useCurrentMusic from "@/Store/CurrentMusicStore";
import { Play, SkipForward, Pause } from "lucide-react-native";
import { View, Text, Pressable, Image } from "react-native-css/components";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import useAudioContext from "@/Hooks/useAudioContext";
import useThemeStore from "@/Store/ThemeStore";

const MiniPlayer = () => {
  const currentSong = useCurrentMusic((state) => state.currentMusic);
  const insest = useSafeAreaInsets();
  const router = useRouter();
  const { player, playerStatus, moveToNextMusic } = useAudioContext();
  const theme = useThemeStore((state) => state.theme);

  return (
    <Pressable
      onPress={() => router.push("/player")}
      className={`${theme === "dark" ? "bg-bg-dark-surface border-border-dark/30 " : "bg-bg-light-surface border-border-light"} w-102  h-18 rounded-2xl absolute p-4 pr-6 flex-row transition-all duration-300 justify-between items-center border`}
      style={{
        bottom: currentSong ? insest.bottom + 65 : -100,
        marginHorizontal: 16,
      }}
    >
      <View className="flex-row gap-4.5 items-center">
        {currentSong?.detail.metadata.artwork ? (
          <Image
            source={{ uri: currentSong?.detail.metadata.artwork }}
            className="w-14 h-14 rounded-2xl"
          />
        ) : (
          <View className="rounded-2xl bg-gradieng-ocean w-14 h-14"></View>
        )}
        <View>
          <Text
            className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} w-50 text-[13px] font-Poppins-Medium`}
            numberOfLines={1}
          >
            {currentSong?.detail.metadata.name}
          </Text>
          <Text
            className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-[11px] w-40 font-Poppins-Regular`}
            numberOfLines={1}
          >
            {currentSong?.detail.metadata.artist}
          </Text>
        </View>
      </View>
      <View className="flex-row gap-5">
        {playerStatus.playing ? (
          <Pressable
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

        <Pressable onPress={moveToNextMusic}>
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
