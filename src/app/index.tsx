import MiniPlayer from "@/Components/MiniPlayer";
import PageHeader from "@/Components/PageHeader";
import Search from "@/Components/Search";
import { Alert, Modal, Text } from "react-native";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import MusicContainer from "@/Components/MusicContainer";
import { useEffect, useState } from "react";
import * as MediaLibrary from "expo-media-library";
import useMusics from "@/Hooks/useMusics";
import { ModalContentType, MusicType } from "@/Types/types";
import BottomSheet from "@/Components/BottomSheet";

export default function Index() {
  const [musics, setMusics] = useState<MusicType[]>([]);
  const [allMusics, setAllMusics] = useState<MusicType[]>([]);
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    (async () => {
      const permission = await requestPermission();
      if (permission.granted) {
        const musics = await takeMusics();
        setMusics(musics);
        setAllMusics(musics);
        setLoading(false);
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
      <Search allMusics={allMusics} setMusics={setMusics} />
      {/* <QuickAccess /> */}
      <MusicContainer
        setBottomSheetContent={setBottomSheetContent}
        musics={musics}
        setLoading={setLoading}
        loading={loading}
      />
      <BottomSheet
        bottomSheetContent={bottomSheetContent}
        setBottomSheetContent={setBottomSheetContent}
      />
      <MiniPlayer />
    </SafeAreaView>
  );
}
