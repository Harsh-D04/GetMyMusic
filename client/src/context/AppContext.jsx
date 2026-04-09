import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";
import { fetchLiked, postLike } from "../services/api.js";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [mood, setMood] = useState(null);
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedSongs, setLikedSongs] = useState([]);
  const [currentPlayingSong, setCurrentPlayingSong] = useState(null);
  const [isPlayerPlaying, setIsPlayerPlaying] = useState(true);

  const refreshLiked = useCallback(async () => {
    try {
      const list = await fetchLiked();
      setLikedSongs(list);
    } catch {
      toast.error("Could not load liked songs.");
    }
  }, []);

  const likeSongRemote = useCallback(async (song) => {
    if (!song?.videoId) return;
    try {
      await postLike({
        videoId: song.videoId,
        title: song.title,
        thumbnail: song.thumbnail,
      });
      setLikedSongs((prev) => {
        if (prev.some((p) => p.videoId === song.videoId)) return prev;
        return [
          {
            videoId: song.videoId,
            title: song.title,
            thumbnail: song.thumbnail,
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ];
      });
    } catch {
      toast.error("Could not save like. Try again.");
    }
  }, []);

  const value = useMemo(
    () => ({
      mood,
      setMood,
      songs,
      setSongs,
      currentIndex,
      setCurrentIndex,
      likedSongs,
      setLikedSongs,
      currentPlayingSong,
      setCurrentPlayingSong,
      isPlayerPlaying,
      setIsPlayerPlaying,
      refreshLiked,
      likeSongRemote,
    }),
    [
      mood,
      songs,
      currentIndex,
      likedSongs,
      currentPlayingSong,
      isPlayerPlaying,
      refreshLiked,
      likeSongRemote,
    ]
  );

  return (
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
