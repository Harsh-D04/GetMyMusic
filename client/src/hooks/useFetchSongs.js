import { useEffect, useState, useRef, useCallback } from "react";
import toast from "react-hot-toast";
import { fetchSongs } from "../services/api.js";

const DEBOUNCE_MS = 320;

export function useFetchSongs(mood) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const reqId = useRef(0);

  const runFetch = useCallback(async (m) => {
    const id = ++reqId.current;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSongs(m);
      if (id !== reqId.current) return;
      setSongs(data);
      if (!data.length) {
        setError("empty");
      }
    } catch (e) {
      if (id !== reqId.current) return;
      setSongs([]);
      setError(e?.response?.data?.message || e?.message || "fetch_failed");
      toast.error("Could not load tracks. Check connection or API key.");
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!mood) {
      setSongs([]);
      setError(null);
      setLoading(false);
      return;
    }
    const t = window.setTimeout(() => {
      runFetch(mood);
    }, DEBOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [mood, runFetch]);

  return { songs, loading, error, setSongs, refetch: () => mood && runFetch(mood) };
}
