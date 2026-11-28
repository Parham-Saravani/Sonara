import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { X } from "lucide-react-native";
import { MusicType } from "@/Types/types";
import useAllMusics from "@/Store/AllMusicsStore";

type SearchProps = {
  setMusics: Dispatch<SetStateAction<MusicType[]>>;
};
const Search = ({ setMusics }: SearchProps) => {
  const [searchText, setSearchText] = useState("");
  const allMusics = useAllMusics((state) => state.allMusics);

  useEffect(() => {
    if (allMusics) {
      const filtered = allMusics.filter(
        (music) =>
          music.detail.metadata.name?.includes(searchText) ||
          music.detail.metadata.artist?.includes(searchText),
      );

      setMusics(filtered);
    }
  }, [searchText]);

  return (
    <View className="w-full">
      <TextInput
        className="font-Poppins-Regular relative bg-bg-surface border w-full placeholder:text-text-secondary h-15 border-border/30 rounded-3xl mt-5 text-[15px] text-text-secondary pl-4 pr-14"
        placeholder="Search songs"
        value={searchText}
        onChangeText={setSearchText}
      ></TextInput>
      {searchText && (
        <Pressable
          onPress={() => setSearchText("")}
          style={({ pressed }) => ({
            backgroundColor: pressed ? "#232534" : "#232334",
            position: "absolute",
            right: 10,
            top: 30,
            borderRadius: "100%",
            padding: 3,
          })}
        >
          <X size={20} color="#fff" />
        </Pressable>
      )}
    </View>
  );
};

export default Search;
