import { View, Text, Pressable } from "react-native";

const QuickAccess = () => {
  return (
    <View className="flex-row mt-6">
      <Pressable className="bg-gradieng-primary w-full h-14 rounded-3xl justify-center items-center">
        <Text className="text-text-primary text-xl font-semibold">Play All</Text>
      </Pressable>
    </View>
  );
};

export default QuickAccess;
