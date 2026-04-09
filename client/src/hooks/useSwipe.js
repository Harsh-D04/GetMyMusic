import { useCallback } from "react";
import { animate } from "framer-motion";

export const SWIPE_THRESHOLD = 120;

const exitSpring = { type: "spring", stiffness: 420, damping: 38 };
const snapSpring = { type: "spring", stiffness: 400, damping: 32 };

export function useSwipe({ onSwipeLeft, onSwipeRight }) {
  const onDragEnd = useCallback(
    async (_, info, xMotion) => {
      const ox = info.offset.x;
      if (ox > SWIPE_THRESHOLD) {
        await animate(xMotion, 1100, exitSpring);
        onSwipeRight?.();
        return;
      }
      if (ox < -SWIPE_THRESHOLD) {
        await animate(xMotion, -1100, exitSpring);
        onSwipeLeft?.();
        return;
      }
      await animate(xMotion, 0, snapSpring);
    },
    [onSwipeLeft, onSwipeRight]
  );

  return { onDragEnd, SWIPE_THRESHOLD };
}
