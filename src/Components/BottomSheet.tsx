import { View, Text, Modal, Pressable } from "react-native-css/components";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as MediaLibrary from "expo-media-library";
import useMusics from "@/Hooks/useMusics";
import useAudioContext from "@/Hooks/useAudioContext";
import useCurrentMusic from "@/Store/CurrentMusicStore";
import useThemeStore from "@/Store/ThemeStore";
import useFavoritePlaylist from "@/Store/FavoritePlaylistStore";
import useAllMusics from "@/Store/AllMusicsStore";
import { useEffect } from "react";

const BottomSheet = () => {
  const inset = useSafeAreaInsets();
  const { takeMusics } = useMusics();
  const { player } = useAudioContext();
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const setAllMusics = useAllMusics((state) => state.setAllMusics);
  const setCurrentMusic = useCurrentMusic((state) => state.setCurrentMusic);
  const theme = useThemeStore((state) => state.theme);
  const addToFavorites = useFavoritePlaylist((state) => state.addToFavorite);
  const bottomSheetContent = useCurrentMusic(
    (state) => state.bottomSheetContent,
  );
  const setBottomSheetContent = useCurrentMusic(
    (state) => state.setBottomSheetContent,
  );

  const deleteMusicHandler = async () => {
    if (bottomSheetContent!.asset) {
      try {
        if (bottomSheetContent!.uri === currentMusic?.uri) {
          setCurrentMusic(null);
          player.pause();
        }
        await MediaLibrary.Asset.delete([bottomSheetContent!.asset]);
        setBottomSheetContent({
          detail: null,
          uri: null,
          asset: null,
          isModalVisible: false,
        });
        const songs = await takeMusics();
        setAllMusics(songs);
      } catch (error) {
        setBottomSheetContent({
          detail: null,
          uri: null,
          asset: null,
          isModalVisible: false,
        });
      }
    }
  };
  const addToFavoriteHandler = () => {
    addToFavorites({
      uri: bottomSheetContent!.uri!,
      asset: bottomSheetContent!.asset!,
      detail: bottomSheetContent!.detail!,
    });
  };

  const activities = [
    { title: "Delete", handler: deleteMusicHandler },
    { title: "Add to favorites", handler: addToFavoriteHandler },
  ];

  return (
    <Modal
      transparent
      visible={bottomSheetContent.isModalVisible}
      animationType="fade"
    >
      <View className="justify-end items-center flex-1">
        <Pressable
          className="absolute bg-black/50 inset-0"
          onPress={() =>
            setBottomSheetContent({
              detail: null,
              uri: null,
              asset: null,
              isModalVisible: false,
            })
          }
        ></Pressable>
        <View
          style={{
            bottom: inset.bottom + 10,
            borderRadius: 20,
            width: 350,
            padding: 16,
            backgroundColor: theme === "dark" ? "#181824" : "#ffffff",
          }}
        >
          {activities.map((item) => (
            <Pressable
              onPress={item.handler}
              style={({ pressed }) => ({
                padding: 14,
                borderRadius: 10,
                backgroundColor: pressed
                  ? theme === "dark"
                    ? "#232334"
                    : "#f0f0f7"
                  : "transparent",
              })}
            >
              <Text
                className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} text-lg font-Poppins-Medium`}
              >
                {item.title}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </Modal>
  );
};

export default BottomSheet;
