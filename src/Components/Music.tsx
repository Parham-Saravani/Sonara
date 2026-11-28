import { View, Text, Pressable, Image } from "react-native";
import { EllipsisVertical } from "lucide-react-native";
import useCurrentMusic from "@/Store/CurrentMusicStore";
import type { MusicType } from "@/Types/types";
import useAudioContext from "@/Hooks/useAudioContext";

const Music = ({ uri, detail }: MusicType) => {
  const setCurrentMusic = useCurrentMusic((state) => state.setCurrentMusic);
  const { player, playMusicHander } = useAudioContext();

  return (
    <Pressable
      onPress={() => {
        console.log("playing ", detail.metadata.name);
        playMusicHander();
        setCurrentMusic({ uri, detail });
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
        backgroundColor: pressed ? "rgba(24, 24, 36, 0.3)" : "transparent",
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
            className="text-text-primary w-55 text-[13px]"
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
      <Pressable
        style={({ pressed }) => ({
          backgroundColor: pressed ? "rgba(24, 24, 36, 0.5)" : "transparent",
          borderRadius: 7,
          padding: 4,
        })}
      >
        <EllipsisVertical size={16} color="#fff" />
      </Pressable>
    </Pressable>
  );
};

export default Music;
