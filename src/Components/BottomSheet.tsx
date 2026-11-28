import { ModalContentType, MusicType } from "@/Types/types";
import { Dispatch, SetStateAction } from "react";
import { View, Text, Modal, Pressable } from "react-native-css/components";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as MediaLibrary from "expo-media-library";
import useMusics from "@/Hooks/useMusics";
import player from "@/app/player";
import useAudioContext from "@/Hooks/useAudioContext";
import useCurrentMusic from "@/Store/CurrentMusicStore";

type BottomSheetProps = {
  bottomSheetContent: ModalContentType;
  setMusics: Dispatch<SetStateAction<MusicType[]>>;
  setBottomSheetContent: Dispatch<SetStateAction<ModalContentType>>;
};

const BottomSheet = ({
  bottomSheetContent,
  setMusics,
  setBottomSheetContent,
}: BottomSheetProps) => {
  const inset = useSafeAreaInsets();
  const { takeMusics } = useMusics();
  const { player } = useAudioContext();
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const setCurrentMusic = useCurrentMusic((state) => state.setCurrentMusic);

  const deleteMusicHandler = async () => {
    if (bottomSheetContent.asset) {
      try {
        if (bottomSheetContent.uri === currentMusic?.uri) {
          setCurrentMusic(null);
          player.pause();
        }
        await MediaLibrary.Asset.delete([bottomSheetContent.asset]);
        setBottomSheetContent({
          uri: null,
          asset: null,
          isModalVisible: false,
        });
        const songs = await takeMusics();
        setMusics(songs);
      } catch (error) {
      } finally {
      }
    }
  };

  return (
    <Modal
      transparent
      visible={bottomSheetContent.isModalVisible}
      animationType="slide"
    >
      <Pressable
        onPress={() =>
          setBottomSheetContent({
            uri: null,
            asset: null,
            isModalVisible: false,
          })
        }
        className={`justify-end items-center flex-1 transition-colors duration-300`}
      >
        <View
          style={{ bottom: inset.bottom }}
          className={`rounded-3xl w-[370px] bg-bg-surface p-4`}
        >
          <Pressable
            onPress={deleteMusicHandler}
            style={({ pressed }) => ({
              padding: 14,
              borderRadius: 10,
              backgroundColor: pressed ? "#232334" : "transparent",
            })}
          >
            <Text className="text-text-primary text-lg font-Poppins-Medium">
              Delete
            </Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => ({
              padding: 14,
              borderRadius: 10,
              backgroundColor: pressed ? "#232334" : "transparent",
            })}
          >
            <Text className="text-text-primary text-lg font-Poppins-Medium">
              Add to favorites
            </Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
};

export default BottomSheet;
