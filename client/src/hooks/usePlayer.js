import { useCallback, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext.jsx";

export function usePlayer() {
  const {
    currentPlayingSong,
    setCurrentPlayingSong,
    isPlayerPlaying,
    setIsPlayerPlaying,
  } = useApp();
  const playerRef = useRef(null);

  const onReady = useCallback((event) => {
    playerRef.current = event.target;
    try {
      event.target.playVideo();
    } catch {
      /* autoplay policies */
    }
  }, []);

  useEffect(() => {
    const p = playerRef.current;
    if (!p || !currentPlayingSong) return;
    try {
      if (isPlayerPlaying) p.playVideo();
      else p.pauseVideo();
    } catch {
      /* ignore */
    }
  }, [isPlayerPlaying, currentPlayingSong]);

  const togglePlay = useCallback(() => {
    setIsPlayerPlaying((v) => !v);
  }, [setIsPlayerPlaying]);

  const playSong = useCallback(
    (song) => {
      if (!song?.videoId) return;
      setCurrentPlayingSong(song);
      setIsPlayerPlaying(true);
    },
    [setCurrentPlayingSong, setIsPlayerPlaying]
  );

  const stop = useCallback(() => {
    setIsPlayerPlaying(false);
    const p = playerRef.current;
    try {
      p?.pauseVideo?.();
    } catch {
      /* ignore */
    }
  }, [setIsPlayerPlaying]);

  return {
    currentPlayingSong,
    isPlayerPlaying,
    onReady,
    togglePlay,
    playSong,
    stop,
    playerRef,
  };
}
