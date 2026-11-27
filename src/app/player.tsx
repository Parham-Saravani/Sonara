import useCurrentMusic from "@/Store/CurrentMusicStore";
import { View, Text, Image, Pressable } from "react-native";
import { styled } from "react-native-css";
import {
  Pause,
  Play,
  SkipForward,
  SkipBack,
  PlaySquare,
} from "lucide-react-native";
import { SafeAreaView as RNSafeArea } from "react-native-safe-area-context";
import Slider from "@react-native-community/slider";
import useAudioContext from "@/Hooks/useAudioContext";

const formatTime = (duration: number) => {
  const minute = Math.floor(duration / 60);
  const second = duration % 60;
  return `${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
};
const SafeAreaView = styled(RNSafeArea);
const player = () => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const isPlaying = useCurrentMusic((state) => state.isPlaying);
  const playMusic = useCurrentMusic((state) => state.playMusic);
  const pauseMusic = useCurrentMusic((state) => state.pauseMusic);
  const { player, playerStatus, playMusicHander } = useAudioContext();

  return (
    <SafeAreaView className="bg-bg-primary flex-1 pt-15 pl-7 pr-7 items-center">
      {currentMusic?.detail.metadata.artwork ? (
        <Image
          className="w-full h-100 rounded-3xl"
          source={{ uri: currentMusic?.detail.metadata.artwork }}
        />
      ) : (
        <View className="w-full h-100 bg-gradieng-primary rounded-3xl"></View>
      )}
      <View className="mt-7 items-center">
        <Text
          className="text-text-primary font-bold text-3xl max-w-80"
          numberOfLines={1}
        >
          Halet Khobe
          {/* {currentMusic?.detail.metadata.name} */}
        </Text>
        <Text
          className="text-text-secondary text-xl max-w-80"
          numberOfLines={1}
        >
          Khojasteh
          {/* {currentMusic?.detail.metadata.artist} */}
        </Text>
      </View>

      <View className="w-full relative">
        <Slider
          style={{ width: "100%", height: 20, marginTop: 40 }}
          minimumValue={playerStatus.currentTime}
          maximumValue={playerStatus.duration}
          minimumTrackTintColor="#FFFFFF"
          maximumTrackTintColor="gray"
          thumbSize={15}
        />
        <Text className="text-text-secondary text-sm absolute -bottom-6 left-1">
          {formatTime(playerStatus.currentTime)}
        </Text>
        <Text className="text-text-secondary text-sm absolute -bottom-6 right-1">
          {formatTime(playerStatus.duration)}
        </Text>
      </View>

      <View className="mt-15 flex-row gap-10">
        <Pressable>
          <SkipBack size={40} color="#fff" fill="#fff" />
        </Pressable>
        {isPlaying ? (
          <Pressable
            onPress={() => {
              playMusicHander();
            }}
          >
            <Pause size={40} color="#fff" fill="#fff" />
          </Pressable>
        ) : (
          <Pressable
            onPress={() => {
              player.play();
            }}
          >
            <Play size={40} color="#fff" fill="#fff" />
          </Pressable>
        )}

        <Pressable>
          <SkipForward size={40} color="#fff" fill="#fff" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default player;
