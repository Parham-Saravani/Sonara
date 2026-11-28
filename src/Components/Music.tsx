import { View, Text, Pressable, Image } from "react-native";
import { AudioLines, EllipsisVertical } from "lucide-react-native";
import useCurrentMusic from "@/Store/CurrentMusicStore";
import type { MusicType } from "@/Types/types";
import useAudioContext from "@/Hooks/useAudioContext";

const Music = ({ uri, detail }: MusicType) => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const { playMusicHander } = useAudioContext();

  return (
    <Pressable
      onPress={() => {
        playMusicHander({ uri, detail });
      }}
      style={({ pressed }) => ({
        width: "100%",
        height: 70,
        borderRadius: 10,
        paddingInline: 9,
        paddingBlock: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor:
          pressed || currentMusic?.uri === uri
            ? "rgba(24, 24, 36, 0.3)"
            : "transparent",
      })}
    >
      <View className="flex-row gap-4.5 items-center">
        {detail.metadata.artwork ? (
          <Image
            source={{ uri: detail.metadata.artwork }}
            className="w-15 h-15 rounded-2xl"
          />
        ) : (
          <View className="rounded-2xl bg-gradieng-primary w-15 h-15"></View>
        )}
        <View>
          <Text
            className={`${currentMusic?.uri === uri ? "text-accent-primary" : "text-text-primary"} w-55 text-[13px]`}
            numberOfLines={1}
          >
            {detail.metadata.name}
          </Text>
          <Text
            className="text-text-secondary w-45 text-[11px]"
            numberOfLines={1}
          >
            {detail.metadata.artist}
          </Text>
        </View>
      </View>
      <View className="flex-row gap-3">
        {currentMusic?.uri === uri && <AudioLines size={23} color="#8b5cf6" />}
        <Pressable
          style={({ pressed }) => ({
            backgroundColor: pressed ? "rgba(24, 24, 36, 0.5)" : "transparent",
            borderRadius: 7,
            padding: 4,
            paddingBlock: 5,
          })}
        >
          <EllipsisVertical size={16} color="#fff" />
        </Pressable>
      </View>
    </Pressable>
  );
};

export default Music;
