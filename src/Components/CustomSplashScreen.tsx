import { View, Text, Modal, Image } from "react-native";

const CustomSplashScreen = () => {
  return (
    <Modal visible animationType="fade">
      <View className="flex-1 relative bg-bg-primary items-center justify-center">
        <Image
          source={require("../../assets/images/splash-image.png")}
          style={{ width: 200, height: 200 }}
        />
        <Text className="text-5xl text-text-primary font-bold">Sonara</Text>
      </View>
    </Modal>
  );
};

export default CustomSplashScreen;
