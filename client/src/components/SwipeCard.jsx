import { memo, useCallback, useMemo } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useSwipe, SWIPE_THRESHOLD } from "../hooks/useSwipe.js";

function SwipeCardComponent({
  song,
  isTop,
  onSwipeLeft,
  onSwipeRight,
  onTap,
  stackIndex,
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-280, 280], [-18, 18]);
  const dragOpacity = useTransform(
    x,
    [-320, -SWIPE_THRESHOLD, 0, SWIPE_THRESHOLD, 320],
    [0.78, 0.96, 1, 0.96, 0.78]
  );

  const { onDragEnd } = useSwipe({ onSwipeLeft, onSwipeRight });

  const handleDragEnd = useCallback(
    (e, info) => {
      if (!isTop) return;
      onDragEnd(e, info, x);
    },
    [isTop, onDragEnd, x]
  );

  const handleTap = useCallback(() => {
    if (!isTop) return;
    onTap?.(song);
  }, [isTop, onTap, song]);

  const zIndex = 20 - stackIndex;
  const stackScale = 1 - stackIndex * 0.045;
  const yOffset = stackIndex * 12;

  const spring = useMemo(
    () => ({ type: "spring", stiffness: 420, damping: 34 }),
    []
  );

  return (
    <motion.div
      className="swipe-card-shell"
      style={{
        zIndex,
        y: yOffset,
        scale: stackScale,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1 - stackIndex * 0.06, scale: stackScale }}
      transition={spring}
    >
      <motion.article
        className={`swipe-card ${isTop ? "is-top" : ""}`}
        style={{
          x: isTop ? x : 0,
          rotate: isTop ? rotate : 0,
          opacity: isTop ? dragOpacity : 1,
        }}
        drag={isTop ? "x" : false}
        dragElastic={0.85}
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        onTap={handleTap}
        whileTap={isTop ? { scale: 0.99 } : undefined}
      >
        <div className="swipe-card-media">
          <img
            src={song.thumbnail}
            alt=""
            className="swipe-card-img"
            loading={isTop ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
          <div className="swipe-card-gradient" />
          <div className="swipe-card-meta">
            <h2 className="swipe-card-title">{song.title}</h2>
            <p className="swipe-card-channel">{song.channelTitle || "YouTube"}</p>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function propsEqual(prev, next) {
  return (
    prev.song.videoId === next.song.videoId &&
    prev.isTop === next.isTop &&
    prev.stackIndex === next.stackIndex
  );
}

export default memo(SwipeCardComponent, propsEqual);
