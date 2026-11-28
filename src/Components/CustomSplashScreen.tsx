import { View, Text, Modal } from "react-native";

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
