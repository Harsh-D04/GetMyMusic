import { motion } from "framer-motion";

export default function Loader({ label = "Loading vibes…" }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <motion.div
        className="loader-ring"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
      />
      <p className="loader-label">{label}</p>
    </div>
  );
}
