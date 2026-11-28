import { ModalContentType, MusicType } from "@/Types/types";
import { Dispatch, SetStateAction } from "react";
import { View, Text, Modal, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as MediaLibrary from "expo-media-library";
import useAllMusics from "@/Store/AllMusicsStore";
import useMusics from "@/Hooks/useMusics";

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

  const deleteMusicHandler = async () => {
    if (bottomSheetContent.asset) {
      await MediaLibrary.Asset.delete([bottomSheetContent.asset]);
      setBottomSheetContent({ asset: null, isModalVisible: false });
      const songs = await takeMusics();
      setMusics(songs);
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
          setBottomSheetContent({ asset: null, isModalVisible: false })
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
            <Text className="text-text-primary text-lg">Delete</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => ({
              padding: 14,
              borderRadius: 10,
              backgroundColor: pressed ? "#232334" : "transparent",
            })}
          >
            <Text className="text-text-primary text-lg">Add to favorites</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
};

export default BottomSheet;
