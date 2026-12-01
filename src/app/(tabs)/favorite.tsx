import Music from "@/Components/Music";
import PageHeader from "@/Components/PageHeader";
import QuickAccess from "@/Components/QuickAccess";
import useFavoritePlaylist from "@/Store/FavoritePlaylistStore";
import useThemeStore from "@/Store/ThemeStore";
import { PackageOpen } from "lucide-react-native";
import { FlatList } from "react-native";
import { styled } from "react-native-css";
import { Text, View } from "react-native-css/components";
import { SafeAreaView as RNsafeArea } from "react-native-safe-area-context";

const favorite = () => {
  const favoriteMusics = useFavoritePlaylist((state) => state.favoriteMusics);
  const theme = useThemeStore((state) => state.theme);

  const SafeAreaView = styled(RNsafeArea);
  return (
    <SafeAreaView
      className={`${theme === "dark" ? "bg-bg-dark-primary" : "bg-bg-light-primary"} flex-1 pt-5 pl-4 pr-4 items-center`}
    >
      <PageHeader>
        <Text
          className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} text-4xl font-bold content-center font-Poppins-Black`}
        >
          Favorites
        </Text>
      </PageHeader>

      <QuickAccess />

      {favoriteMusics.length !== 0 ? (
        <FlatList
          showsVerticalScrollIndicator={false}
          style={{ width: "100%", marginTop: 24 }}
          contentContainerStyle={{ paddingBottom: 70 }}
          data={favoriteMusics}
          initialNumToRender={8}
          renderItem={({ item }) => <Music {...item} />}
          keyExtractor={(item) => item.uri.toString()}
        ></FlatList>
      ) : (
        <View className="items-center justify-center flex-1 w-full">
          <PackageOpen
            size={110}
            color={theme === "dark" ? "#454451" : "black"}
            strokeWidth={1.2}
          />
          <Text
            className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-xl mt-5`}
          >
            Empty
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default favorite;
