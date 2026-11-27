import { View, Text } from "react-native";
import { SplashScreen } from "expo-router";
import { useEffect } from "react";

const CustomSplashScreen = ({ onDone }: { onDone: () => void }) => {
  useEffect(() => {
    SplashScreen.hide();
    const time = setTimeout(() => onDone, 2000);
    return () => clearTimeout(time);
  }, []);
  return (
    <View className="flex-1 relative bg-bg-primary items-center justify-center">
      <Text className="text-7xl text-accent-primary font-bold">Sonara</Text>
    </View>
  );
};

export default CustomSplashScreen;
