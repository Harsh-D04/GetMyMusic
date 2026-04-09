import { useCallback, useEffect, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import SwipeDeck from "../components/SwipeDeck.jsx";
import Loader from "../components/Loader.jsx";
import { useFetchSongs } from "../hooks/useFetchSongs.js";
import { usePlayer } from "../hooks/usePlayer.js";
import { useApp } from "../context/AppContext.jsx";

const VALID_MOODS = new Set([
  "happy",
  "sad",
  "energetic",
  "relaxed",
  "romantic",
  "vibe",
]);

export default function Swipe() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const moodParam = (params.get("mood") || "").toLowerCase();

  const {
    setMood,
    setSongs,
    songs,
    currentIndex,
    setCurrentIndex,
    likeSongRemote,
  } = useApp();
  const { playSong } = usePlayer();

  const { songs: fetched, loading, error, refetch } = useFetchSongs(
    VALID_MOODS.has(moodParam) ? moodParam : null
  );

  useEffect(() => {
    if (!VALID_MOODS.has(moodParam)) {
      navigate("/", { replace: true });
    }
  }, [moodParam, navigate]);

  useEffect(() => {
    if (VALID_MOODS.has(moodParam)) setMood(moodParam);
  }, [moodParam, setMood]);

  useEffect(() => {
    setSongs(fetched);
  }, [fetched, setSongs]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [moodParam, setCurrentIndex]);

  const deckSongs = useMemo(() => songs, [songs]);

  const handleSwipeRight = useCallback(
    (song) => {
      playSong(song);
      likeSongRemote(song);
      setCurrentIndex((i) => i + 1);
    },
    [playSong, likeSongRemote, setCurrentIndex]
  );

  const handleSwipeLeft = useCallback(() => {
    setCurrentIndex((i) => i + 1);
  }, [setCurrentIndex]);

  const handlePreview = useCallback(
    (song) => {
      playSong(song);
    },
    [playSong]
  );

  const exhausted = !loading && deckSongs.length > 0 && currentIndex >= deckSongs.length;
  const empty = !loading && error === "empty";
  const failed = !loading && error && error !== "empty";

  return (
    <main className="page page-swipe">
      <div className="swipe-header">
        <p className="swipe-mood-pill glass">
          Mood: <span className="gradient-text">{moodParam}</span>
        </p>
      </div>

      {loading && <Loader label="Finding your tracks…" />}

      {failed && (
        <div className="fallback-card glass">
          <h2 className="fallback-title">Something broke</h2>
          <p className="fallback-text">Check your network or YouTube API key.</p>
          <button type="button" className="btn-primary" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      )}

      {empty && (
        <div className="fallback-card glass">
          <h2 className="fallback-title">No results</h2>
          <p className="fallback-text">Try another mood.</p>
          <button type="button" className="btn-primary" onClick={() => navigate("/")}>
            Pick mood
          </button>
        </div>
      )}

      {!loading && !failed && !empty && deckSongs.length > 0 && !exhausted && (
        <SwipeDeck
          songs={deckSongs}
          currentIndex={currentIndex}
          onSwipeRight={handleSwipeRight}
          onSwipeLeft={handleSwipeLeft}
          onPreview={handlePreview}
        />
      )}

      {exhausted && (
        <div className="fallback-card glass">
          <h2 className="fallback-title">You cleared the deck</h2>
          <p className="fallback-text">New picks? Switch mood or refresh.</p>
          <div className="fallback-actions">
            <button type="button" className="btn-primary" onClick={() => navigate("/")}>
              New mood
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setCurrentIndex(0);
              }}
            >
              Replay stack
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
