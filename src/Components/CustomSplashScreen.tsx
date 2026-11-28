import { View, Text, Modal, Image } from "react-native";

const CustomSplashScreen = () => {
  return (
    <Modal visible animationType="fade">
      <View className="flex-1 relative bg-bg-primary items-center justify-center">
        <Image
          source={require("../../assets/images/splash-image.png")}
          style={{ width: 250, height: 170, objectFit: "cover" }}
        />
      </View>
    </Modal>
  );
};

export default CustomSplashScreen;
