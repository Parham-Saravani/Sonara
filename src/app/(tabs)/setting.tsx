import PageHeader from "@/Components/PageHeader";
import { Text } from "react-native-css/components";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import useThemeStore from "@/Store/ThemeStore";

const setting = () => {
  const SafeAreaView = styled(RNsafeArea);
  const theme = useThemeStore((state) => state.theme);

  return (
    <SafeAreaView
      className={`${theme === "dark" ? "bg-bg-dark-primary" : "bg-bg-light-primary"} flex-1 pt-5 pl-4 pr-4 items-center`}
    >
      <PageHeader>
        <Text className={`${theme === 'dark' ? 'text-text-dark-primary' : "text-text-light-primary"} text-4xl font-bold  content-center font-Poppins-Black`}>
          Settings
        </Text>
      </PageHeader>
    </SafeAreaView>
  );
};

export default setting;
