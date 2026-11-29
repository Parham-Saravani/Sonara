import PageHeader from "@/Components/PageHeader";
import Search from "@/Components/Search";
import { Text } from "react-native-css/components";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import MusicContainer from "@/Components/MusicContainer";
import { useEffect, useState } from "react";
import * as MediaLibrary from "expo-media-library";
import useMusics from "@/Hooks/useMusics";
import { ModalContentType, MusicType } from "@/Types/types";
import BottomSheet from "@/Components/BottomSheet";
import useAllMusics from "@/Store/AllMusicsStore";
import { Pressable } from "react-native";

export default function Index() {
  const [musics, setMusics] = useState<MusicType[]>([]);
  const SafeAreaView = styled(RNsafeArea);
  const allMusics = useAllMusics((state) => state.allMusics);
  const [bottomSheetContent, setBottomSheetContent] =
    useState<ModalContentType>({
      uri: null,
      asset: null,
      isModalVisible: false,
    });
  useEffect(() => {
    if (allMusics) {
      setMusics(allMusics);
    }
  }, []);

  return (
    <SafeAreaView className="bg-bg-primary flex-1 pt-5 pl-4 pr-4 items-center">
      <PageHeader>
        <Text className="text-text-primary text-4xl font-bold  content-center font-Poppins-Black">
          All Songs
        </Text>
        <Pressable></Pressable>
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
