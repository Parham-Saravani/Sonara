import Music from "@/Components/Music";
import PageHeader from "@/Components/PageHeader";
import useFavoritePlaylist from "@/Store/FavoritePlaylistStore";
import { FlatList } from "react-native";
import { styled } from "react-native-css";
import { Text } from "react-native-css/components";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";

const favorite = () => {
  const favoriteMusics = useFavoritePlaylist((state) => state.favoriteMusics);
  const SafeAreaView = styled(RNsafeArea);
  return (
    <SafeAreaView className="bg-bg-primary flex-1 pt-5 pl-4 pr-4 items-center">
      <PageHeader>
        <Text className="text-text-primary text-4xl font-bold  content-center font-Poppins-Black">
          Favorites
        </Text>
      </PageHeader>
      <FlatList
        showsVerticalScrollIndicator={false}
        style={{ width: "100%" }}
        contentContainerStyle={{ paddingBottom: 70 }}
        data={favoriteMusics}
        initialNumToRender={8}
        renderItem={({ item }) => <Music {...item} />}
        keyExtractor={(item) => item.uri.toString()}
        className="mt-6 pb-20"
      ></FlatList>
    </SafeAreaView>
  );
};

export default favorite;
