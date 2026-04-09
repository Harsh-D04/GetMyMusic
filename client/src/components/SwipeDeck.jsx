import { memo, useCallback, useMemo } from "react";
import SwipeCard from "./SwipeCard.jsx";

function SwipeDeckComponent({ songs, currentIndex, onSwipeRight, onSwipeLeft, onPreview }) {
  const visible = useMemo(() => {
    return songs.slice(currentIndex, currentIndex + 4);
  }, [songs, currentIndex]);

  const handleSwipeRight = useCallback(() => {
    const song = songs[currentIndex];
    if (song) onSwipeRight?.(song);
  }, [songs, currentIndex, onSwipeRight]);

  const handleSwipeLeft = useCallback(() => {
    onSwipeLeft?.();
  }, [onSwipeLeft]);

  if (!visible.length) return null;

  return (
    <div className="swipe-deck">
      {visible
        .map((song, i) => ({ song, i }))
        .reverse()
        .map(({ song, i }) => {
          const stackIndex = i;
          const isTop = stackIndex === 0;
          return (
            <SwipeCard
              key={song.videoId}
              song={song}
              isTop={isTop}
              stackIndex={stackIndex}
              onSwipeLeft={handleSwipeLeft}
              onSwipeRight={handleSwipeRight}
              onTap={onPreview}
            />
          );
        })}
    </div>
  );
}

export default memo(SwipeDeckComponent);
