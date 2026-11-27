import useCurrentMusic from "@/Store/CurrentMusicStore";
import { Play, SkipForward, Pause } from "lucide-react-native";
import { View, Text, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import useAudioContext from "@/Hooks/useAudioContext";

const MiniPlayer = () => {
  const currentSong = useCurrentMusic((state) => state.currentMusic);
  const isPlaying = useCurrentMusic((state) => state.isPlaying);
  const pauseMusic = useCurrentMusic((state) => state.pauseMusic);
  const playMusic = useCurrentMusic((state) => state.playMusic);
  const insest = useSafeAreaInsets();
  const router = useRouter();
  const { player, playMusicHander } = useAudioContext();

  return (
    <Pressable
      onPress={() => router.push("/player")}
      className="bg-bg-surface-elevated w-full h-18 rounded-2xl absolute p-4 pr-6 flex-row transition-all duration-300 justify-between items-center border border-border/50 shadow-2xl"
      style={{ bottom: currentSong ? insest.bottom : -100 }}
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
            className="text-text-primary w-50 text-[13px]"
            numberOfLines={1}
          >
            {currentSong?.detail.metadata.name}
          </Text>
          <Text
            className="text-text-secondary text-[11px] w-40"
            numberOfLines={1}
          >
            {currentSong?.detail.metadata.artist}
          </Text>
        </View>
      </View>
      <View className="flex-row gap-5">
        {isPlaying ? (
          <Pressable
            onPress={() => {
              player.pause();
            }}
          >
            <Pause size={20} color="#fff" fill="#fff" />
          </Pressable>
        ) : (
          <Pressable
            onPress={() => {
              playMusicHander();
            }}
          >
            <Play size={20} color="#fff" fill="#fff" />
          </Pressable>
        )}
        <Pressable>
          <SkipForward size={20} fill="#fff" color="#fff" />
        </Pressable>
      </View>
    </Pressable>
  );
};

export default MiniPlayer;
