import { MusicType } from "@/Types/types";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { TextInput } from "react-native";

type SearchProps = {
  musics: MusicType[];
  setMusics: Dispatch<SetStateAction<MusicType[]>>;
};
const Search = ({ musics, setMusics }: SearchProps) => {
  const [searchText, setSearchText] = useState("");

  return (
    <TextInput
      className="bg-bg-surface border w-full placeholder:text-text-secondary h-15 border-border/50 rounded-3xl mt-5 text-[15px] text-text-secondary pl-4 pr-4"
      placeholder="Search songs"
      value={searchText}
      onChangeText={setSearchText}
    ></TextInput>
  );
};

export default Search;
