import { View, Text, Modal } from "react-native";
import { SplashScreen } from "expo-router";
import { useEffect } from "react";

const CustomSplashScreen = () => {

  return (
    <Modal visible animationType="fade">
      <View className="flex-1 relative bg-bg-primary items-center justify-center">
        <Text className="text-7xl text-accent-primary font-bold">Sonara</Text>
      </View>
    </Modal>
  );
};

export default CustomSplashScreen;
