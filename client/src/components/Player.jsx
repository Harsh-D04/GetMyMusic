import { memo, useMemo } from "react";
import YouTube from "react-youtube";
import { motion, AnimatePresence } from "framer-motion";
import { usePlayer } from "../hooks/usePlayer.js";

const opts = {
  height: "180",
  width: "320",
  playerVars: {
    autoplay: 1,
    controls: 0,
    modestbranding: 1,
    rel: 0,
    playsinline: 1,
  },
};

function PlayerComponent() {
  const {
    currentPlayingSong,
    isPlayerPlaying,
    onReady,
    togglePlay,
    playSong,
  } = usePlayer();

  const videoId = currentPlayingSong?.videoId;

  const ytOpts = useMemo(() => {
    return {
      ...opts,
      playerVars: {
        ...opts.playerVars,
        autoplay: isPlayerPlaying ? 1 : 0,
      },
    };
  }, [isPlayerPlaying]);

  return (
    <AnimatePresence>
      {videoId && (
        <motion.div
          className="player-bar glass"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        >
          <div className="player-yt-hidden" aria-hidden>
            <YouTube
              key={videoId}
              videoId={videoId}
              opts={ytOpts}
              onReady={onReady}
              className="yt-embed"
            />
          </div>
          <button
            type="button"
            className="player-thumb-btn"
            onClick={() => playSong(currentPlayingSong)}
            aria-label="Replay track"
          >
            <img
              src={currentPlayingSong.thumbnail}
              alt=""
              className="player-thumb"
              loading="lazy"
            />
          </button>
          <div className="player-info">
            <p className="player-title">{currentPlayingSong.title}</p>
            <p className="player-sub">Now playing</p>
          </div>
          <button
            type="button"
            className={`player-play ${isPlayerPlaying ? "playing" : ""}`}
            onClick={togglePlay}
            aria-label={isPlayerPlaying ? "Pause" : "Play"}
          >
            {isPlayerPlaying ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default memo(PlayerComponent);
