import PageHeader from "@/Components/PageHeader";
import { Text } from "react-native-css/components";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";

const setting = () => {
  const SafeAreaView = styled(RNsafeArea);
  return (
    <SafeAreaView className="bg-bg-primary flex-1 pt-5 pl-4 pr-4 items-center">
      <PageHeader>
        <Text className="text-text-primary text-4xl font-bold  content-center font-Poppins-Black">
          Settings
        </Text>
      </PageHeader>
    </SafeAreaView>
  );
};

export default setting;
