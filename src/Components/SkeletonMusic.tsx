import { View, Text } from "react-native";
import React from "react";

const SkeletonMusic = () => {
  return (
    <View className="w-full h-20 rounded-xl pt-1.5 pb-1.5 pr-2 pl-2 flex-row justify-between items-center">
      <View className="flex-row gap-4.5 items-center">
        <View className="rounded-2xl bg-gray-700 animate-pulse w-15 h-15"></View>
        <View className="gap-2">
          <Text className="text-text-primary  h-4 w-50 bg-gray-700 animate-pulse rounded-lg"></Text>
          <Text className="text-text-secondary h-4  w-30 bg-gray-700 animate-pulse rounded-lg"></Text>
        </View>
      </View>
      <View className="rounded-xl w-7 h-7 bg-gray-700 animate-pulse"></View>
    </View>
  );
};

export default SkeletonMusic;
