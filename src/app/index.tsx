import MiniPlayer from "@/Components/MiniPlayer";
import PageHeader from "@/Components/PageHeader";
import Search from "@/Components/Search";
import { Text } from "react-native";
import { styled } from "react-native-css";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";
import { Activity, useEffect, useState } from "react";
import MusicContainer from "@/Components/MusicContainer";
import useCurrentMusic from "@/Store/CurrentMusicStore";
import { useRouter } from "expo-router";
export default function Index() {
  const SafeAreaView = styled(RNsafeArea);
  const router = useRouter();
  useEffect(() => {
    router.replace("/player");
  }, []);
  return (
    <SafeAreaView className="relative bg-bg-primary flex-1 pt-5 pl-4 pr-4 items-center">
      <PageHeader>
        <Text className="text-text-primary text-4xl font-bold  content-center ">
          All Songs
        </Text>
      </PageHeader>
      <Search />
      {/* <QuickAccess /> */}
      <MusicContainer />

      <MiniPlayer />
    </SafeAreaView>
  );
}
