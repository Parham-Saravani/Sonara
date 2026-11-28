import MiniPlayer from "@/Components/MiniPlayer";
import PageHeader from "@/Components/PageHeader";
import Search from "@/Components/Search";
import { Alert, Text } from "react-native";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import MusicContainer from "@/Components/MusicContainer";
import { useEffect, useState } from "react";
import * as MediaLibrary from "expo-media-library";
import useMusics from "@/Hooks/useMusics";
import { ModalContentType, MusicType } from "@/Types/types";
import BottomSheet from "@/Components/BottomSheet";
import useAllMusics from "@/Store/AllMusicsStore";

export default function Index() {
  const [musics, setMusics] = useState<MusicType[]>([]);
  const SafeAreaView = styled(RNsafeArea);
  const [bottomSheetContent, setBottomSheetContent] =
    useState<ModalContentType>({
      asset: null,
      isModalVisible: false,
    });

  const [_, requestPermission] = MediaLibrary.usePermissions({
    writeOnly: false,
    granularPermissions: ["audio"],
  });
  const { takeMusics } = useMusics();
  const setAllMusics = useAllMusics((state) => state.setAllMusics);

  useEffect(() => {
    (async () => {
      const permission = await requestPermission();
      if (permission.granted) {
        const musics = await takeMusics();
        if (musics) {
          setMusics(musics);
          setAllMusics(musics);
        }
      } else {
        Alert.alert(
          "Permission denied",
          "You cannot access your media library.",
        );
      }
    })();
  }, []);

  return (
    <SafeAreaView className="relative bg-bg-primary flex-1 pt-5 pl-4 pr-4 items-center">
      <PageHeader>
        <Text className="text-text-primary text-4xl font-bold  content-center ">
          All Songs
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
      <MiniPlayer />
    </SafeAreaView>
  );
}
