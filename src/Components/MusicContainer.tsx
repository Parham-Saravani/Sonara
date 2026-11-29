import { FlatList, View, Text } from "react-native-css/components";
import Music from "@/Components/Music";
import { ModalContentType, MusicType } from "@/Types/types";
import SkeletonMusic from "./SkeletonMusic";
import LottieView from "lottie-react-native";
import { Dispatch, SetStateAction, useState } from "react";
import useMusics from "@/Hooks/useMusics";
import useAllMusics from "@/Store/AllMusicsStore";

type MusicContainerProps = {
  musics: MusicType[];
  setBottomSheetContent: Dispatch<SetStateAction<ModalContentType>>;
};

const MusicContainer = ({
  musics,
  setBottomSheetContent,
}: MusicContainerProps) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { takeMusics } = useMusics();
  const loading = useAllMusics((state) => state.loading);
  const setLoading = useAllMusics((state) => state.setLoading);

  const onRefresh = async () => {
    setLoading(true);
    setIsRefreshing(true);
    const musics = await takeMusics();
    setIsRefreshing(false);
    setLoading(false);
  };
  console.log(loading);
  console.log(musics.length);
  
  if (loading || musics.length === 0) {
    return (
      <FlatList
        style={{ marginTop: 10 }}
        data={Array.from({ length: 8 })}
        renderItem={() => <SkeletonMusic />}
      ></FlatList>
    );
  }

  return musics.length !== 0 ? (
    <FlatList
      refreshing={isRefreshing}
      onRefresh={onRefresh}
      showsVerticalScrollIndicator={false}
      style={{ width: "100%" }}
      contentContainerStyle={{ paddingBottom: 140 }}
      data={musics}
      initialNumToRender={8}
      renderItem={({ item }) => (
        <Music setBottomSheetContent={setBottomSheetContent} {...item} />
      )}
      keyExtractor={(item) => item.uri.toString()}
      className="mt-6 pb-20"
    ></FlatList>
  ) : (
    <View className="flex-1 justify-center items-center px-8">
      <LottieView
        source={require("../../assets/lottie/No-Item-Found.json")}
        autoPlay
        loop
        style={{
          width: 260,
          height: 180,
        }}
      />

      <Text className="text-white text-xl font-bold mt-4">
        No Results Found
      </Text>

      <Text className="text-gray-400 text-sm text-center leading-6 mt-2">
        We couldn't find any music matching
      </Text>
    </View>
  );
};

export default MusicContainer;
