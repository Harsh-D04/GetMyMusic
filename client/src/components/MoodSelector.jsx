import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const MOODS = [
  { id: "happy", emoji: "😊", name: "Happy" },
  { id: "sad", emoji: "😢", name: "Sad" },
  { id: "energetic", emoji: "⚡", name: "Energetic" },
  { id: "relaxed", emoji: "🌿", name: "Relaxed" },
  { id: "romantic", emoji: "💕", name: "Romantic" },
  { id: "vibe", emoji: "✨", name: "Main character" },
];

function MoodSelectorComponent({ onSelectMood }) {
  const navigate = useNavigate();

  const handlePick = useCallback(
    (id) => {
      onSelectMood?.(id);
      navigate(`/swipe?mood=${encodeURIComponent(id)}`);
    },
    [navigate, onSelectMood]
  );

  return (
    <div className="mood-screen">
      <motion.div
        className="mood-hero"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <h1 className="mood-title">
          What&apos;s your <span className="gradient-text">mood</span>?
        </h1>
        <p className="mood-sub">Swipe tracks. Save the hits.</p>
      </motion.div>

      <div className="mood-grid">
        {MOODS.map((m, i) => (
          <motion.button
            key={m.id}
            type="button"
            className="mood-card glass"
            onClick={() => handlePick(m.id)}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.06 * i, type: "spring", stiffness: 380, damping: 28 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="mood-emoji" aria-hidden>
              {m.emoji}
            </span>
            <span className="mood-name">{m.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default memo(MoodSelectorComponent);
