import { useCallback } from "react";
import MoodSelector from "../components/MoodSelector.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Home() {
  const { setMood } = useApp();

  const onSelectMood = useCallback(
    (id) => {
      setMood(id);
    },
    [setMood]
  );

  return (
    <main className="page page-home">
      <MoodSelector onSelectMood={onSelectMood} />
    </main>
  );
}
