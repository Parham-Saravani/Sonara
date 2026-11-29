import PageHeader from "@/Components/PageHeader";
import Search from "@/Components/Search";
import { Text } from "react-native-css/components";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import MusicContainer from "@/Components/MusicContainer";
import { useEffect, useState } from "react";
import { ModalContentType, MusicType } from "@/Types/types";
import BottomSheet from "@/Components/BottomSheet";
import useAllMusics from "@/Store/AllMusicsStore";
import useThemeStore from "@/Store/ThemeStore";

export default function Index() {
  const [musics, setMusics] = useState<MusicType[]>([]);
  const SafeAreaView = styled(RNsafeArea);
  const allMusics = useAllMusics((state) => state.allMusics);
  const theme = useThemeStore((state) => state.theme);
  const [bottomSheetContent, setBottomSheetContent] =
    useState<ModalContentType>({
      detail: null,
      uri: null,
      asset: null,
      isModalVisible: false,
    });

  useEffect(() => {
    if (allMusics) {
      setMusics(allMusics);
    }
  }, [allMusics]);

  return (
    <SafeAreaView
      className={`${theme === "dark" ? "bg-bg-dark-primary" : "bg-bg-light-primary"} flex-1 pt-5 pl-4 pr-4 items-center`}
    >
      <PageHeader>
        <Text
          className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} text-4xl font-bold  content-center font-Poppins-Black`}
        >
          All songs
        </Text>
      </PageHeader>

      <Search setMusics={setMusics} />
      {/* <QuickAccess /> */}
      <MusicContainer
        setBottomSheetContent={setBottomSheetContent}
        musics={musics}
      />
      <BottomSheet
        setMusics={setMusics}
        bottomSheetContent={bottomSheetContent}
        setBottomSheetContent={setBottomSheetContent}
      />
    </SafeAreaView>
  );
}
