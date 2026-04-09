import { useEffect, useCallback, memo } from "react";
import { motion } from "framer-motion";
import { useApp } from "../context/AppContext.jsx";
import { usePlayer } from "../hooks/usePlayer.js";

const Row = memo(function LikedRow({ item, onPlay }) {
  return (
    <motion.li
      layout
      className="liked-row glass"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <button type="button" className="liked-row-main" onClick={() => onPlay(item)}>
        <img src={item.thumbnail} alt="" className="liked-thumb" loading="lazy" />
        <div className="liked-meta">
          <p className="liked-title">{item.title}</p>
          <p className="liked-hint">Tap to play</p>
        </div>
      </button>
    </motion.li>
  );
});

export default function Liked() {
  const { likedSongs, refreshLiked } = useApp();
  const { playSong } = usePlayer();

  useEffect(() => {
    refreshLiked();
  }, [refreshLiked]);

  const onPlay = useCallback(
    (item) => {
      playSong({
        videoId: item.videoId,
        title: item.title,
        thumbnail: item.thumbnail,
        channelTitle: "Liked",
      });
    },
    [playSong]
  );

  if (!likedSongs.length) {
    return (
      <main className="page page-liked">
        <div className="fallback-card glass">
          <h2 className="fallback-title">No likes yet</h2>
          <p className="fallback-text">Swipe right on tracks you love — they land here.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="page page-liked">
      <h1 className="page-title">
        Your <span className="gradient-text">likes</span>
      </h1>
      <ul className="liked-list">
        {likedSongs.map((item) => (
          <Row key={item.videoId} item={item} onPlay={onPlay} />
        ))}
      </ul>
    </main>
  );
}
