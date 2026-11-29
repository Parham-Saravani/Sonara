import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Pressable, TextInput, View } from "react-native-css/components";
import { X } from "lucide-react-native";
import { MusicType } from "@/Types/types";
import useAllMusics from "@/Store/AllMusicsStore";
import useThemeStore from "@/Store/ThemeStore";

type SearchProps = {
  setMusics: Dispatch<SetStateAction<MusicType[]>>;
};
const Search = ({ setMusics }: SearchProps) => {
  const [searchText, setSearchText] = useState("");
  const allMusics = useAllMusics((state) => state.allMusics);
  const theme = useThemeStore((state) => state.theme);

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
        className={`font-Poppins-Regular placeholder:font-Poppins-Regular relative border w-full h-15 ${theme === "dark" ? "border-border-dark/30 placeholder:text-text-dark-secondary bg-bg-dark-surface/30" : "border-border-light placeholder:text-text-light-secondary bg-bg-light-surface"} rounded-2xl mt-5 text-[13px] text-text-secondary pl-4 pr-14`}
        placeholder="Search songs"
        value={searchText}
        onChangeText={setSearchText}
      ></TextInput>
      {searchText && (
        <Pressable
          onPress={() => setSearchText("")}
          style={({ pressed }) => ({
            backgroundColor: pressed
              ? theme === "dark"
                ? "#232534"
                : "#f0f0f7"
              : theme === "dark"
                ? "#232334"
                : "#f0f0f7",
            position: "absolute",
            right: 10,
            top: 30,
            borderRadius: "100%",
            padding: 3,
          })}
        >
          <X size={20} color={`${theme === "dark" ? "#fff" : "black"}`} />
        </Pressable>
      )}
    </View>
  );
};

export default Search;
