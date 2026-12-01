import useCurrentMusic from "@/Store/CurrentMusicStore";
import { View, Text, Image, Pressable } from "react-native-css/components";
import { styled } from "react-native-css";
import { Pause, Play, SkipForward, SkipBack, Heart } from "lucide-react-native";
import { SafeAreaView as RNSafeArea } from "react-native-safe-area-context";
import Slider from "@react-native-community/slider";
import useAudioContext from "@/Hooks/useAudioContext";
import { useEffect, useState } from "react";
import useFavoritePlaylist from "@/Store/FavoritePlaylistStore";
import useThemeStore from "@/Store/ThemeStore";

const formatTime = (duration: number) => {
  const minute = Math.floor(duration / 60);
  const second = Math.floor(duration % 60);
  return `${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
};

const SafeAreaView = styled(RNSafeArea);

const player = () => {
  const currentMusic = useCurrentMusic((state) => state.currentMusic);
  const { player, playerStatus } = useAudioContext();
  const [isMusicInFavorite, setIsMusicInFavorite] = useState(false);
  const favoriteMusics = useFavoritePlaylist((state) => state.favoriteMusics);
  const addToFavorite = useFavoritePlaylist((state) => state.addToFavorite);
  const removeFromFavoriteMusic = useFavoritePlaylist(
    (state) => state.removeFromFavoriteMusic,
  );
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const isCurrentMuiscInFavorite = favoriteMusics.find(
      (music) => music.uri === currentMusic?.uri,
    );
    if (isCurrentMuiscInFavorite) {
      setIsMusicInFavorite(true);
    } else {
      setIsMusicInFavorite(false);
    }
  }, [currentMusic]);

  const addOrRemoveMusicToFavoriteHandler = () => {
    const isCurrentMuiscInFavorite = favoriteMusics.find(
      (music) => music.uri === currentMusic?.uri,
    );
    if (isCurrentMuiscInFavorite) {
      removeFromFavoriteMusic(currentMusic!);
      setIsMusicInFavorite(false);
    } else {
      addToFavorite(currentMusic!);
      setIsMusicInFavorite(true);
    }
  };

  return (
    <SafeAreaView
      className={`${theme === "dark" ? "bg-bg-dark-primary" : "bg-bg-light-primary"} flex-1 pt-15 pl-7 pr-7 items-center`}
    >
      {currentMusic?.detail.coverArt ? (
        <Image
          className="w-full h-100 rounded-3xl"
          source={{ uri: currentMusic?.detail.coverArt }}
        />
      ) : (
        <View className="w-full h-100 bg-gradient-primary rounded-3xl"></View>
      )}
      <View className="mt-7 items-center flex-row justify-between w-full">
        <View>
          {currentMusic?.detail.title ? (
            <Text
              className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} font-bold text-3xl max-w-80 font-Poppins-Black`}
              numberOfLines={1}
            >
              {currentMusic?.detail.title}
            </Text>
          ) : (
            <Text
              className={`${theme === "dark" ? "text-text-dark-primary" : "text-text-light-primary"} font-bold text-3xl max-w-80 font-Poppins-Black`}
              numberOfLines={1}
            >
              Unknown
            </Text>
          )}
          {currentMusic?.detail.artist ? (
            <Text
              className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-lg max-w-65 font-Poppins-Regular`}
              numberOfLines={1}
            >
              {currentMusic?.detail.artist}
            </Text>
          ) : (
            <Text
              className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-lg max-w-65 font-Poppins-Regular`}
              numberOfLines={1}
            >
              Unknown artist
            </Text>
          )}
        </View>
        <Pressable
          className="w-12 h-12 justify-center items-center"
          onPress={addOrRemoveMusicToFavoriteHandler}
        >
          <Heart
            size={35}
            color={theme === "dark" ? "#fff" : "black"}
            fill={`${isMusicInFavorite ? (theme === "dark" ? "#fff" : "black") : "transparent"}`}
          />
        </Pressable>
      </View>

      <View className="w-full relative">
        <Slider
          onValueChange={(value) => {
            player.seekTo(value);
          }}
          step={0.01}
          value={playerStatus.currentTime}
          style={{ width: "100%", height: 20, marginTop: 40 }}
          minimumValue={0}
          maximumValue={playerStatus.duration}
          minimumTrackTintColor={theme === "dark" ? "#8b5cf6" : "black"}
          maximumTrackTintColor="gray"
          thumbTintColor={theme === "dark" ? "#fff" : "black"}
          thumbSize={15}
        />
        <Text
          className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-sm absolute -bottom-6 left-1 font-Poppins-Medium`}
        >
          {formatTime(playerStatus.currentTime)}
        </Text>
        <Text
          className={`${theme === "dark" ? "text-text-dark-secondary" : "text-text-light-secondary"} text-sm absolute -bottom-6 right-1 font-Poppins-Medium`}
        >
          {formatTime(playerStatus.duration)}
        </Text>
      </View>

      <View className="mt-15 flex-row gap-10">
        <Pressable onPress={() => {
          player.previous()
          player.play()
        }}>
          <SkipBack
            size={40}
            color={theme === "dark" ? "#fff" : "black"}
            fill={theme === "dark" ? "#fff" : "black"}
          />
        </Pressable>

        {playerStatus.playing ? (
          <Pressable onPress={() => player.pause()}>
            <Pause
              size={40}
              color={theme === "dark" ? "#fff" : "black"}
              fill={theme === "dark" ? "#fff" : "black"}
            />
          </Pressable>
        ) : (
          <Pressable
            onPress={() => {
              player.play();
            }}
          >
            <Play
              size={40}
              color={theme === "dark" ? "#fff" : "black"}
              fill={theme === "dark" ? "#fff" : "black"}
            />
          </Pressable>
        )}

        <Pressable onPress={() => {
          player.next()
          player.play()
        }}>
          <SkipForward
            size={40}
            color={theme === "dark" ? "#fff" : "black"}
            fill={theme === "dark" ? "#fff" : "black"}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default player;
