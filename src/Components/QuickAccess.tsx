import useAudioContext from "@/Hooks/useAudioContext";
import useAllMusics from "@/Store/AllMusicsStore";
import { View, Text, Pressable } from "react-native-css/components";

const QuickAccess = () => {
  const allMusics = useAllMusics((state) => state.allMusics);
  const { playMusicHander } = useAudioContext();
  
  const playFirstMusic = () => {
    if (allMusics) {
      const firstMusic = allMusics?.[0];
      playMusicHander({ ...firstMusic });
    }
  };
  return (
    <View className="flex-row mt-6">
      <Pressable
        onPress={playFirstMusic}
        className="bg-gradient-primary w-full h-14 rounded-xl justify-center items-center"
      >
        <Text className="text-text-dark-primary text-xl font-semibold">
          Play All
        </Text>
      </Pressable>
    </View>
  );
};

export default QuickAccess;
