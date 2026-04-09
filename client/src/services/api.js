import axios from "axios";

const baseURL = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_DEV_API ||
  ""
).replace(/\/$/, "");

const api = axios.create({
  baseURL,
  timeout: 28000,
  headers: { "Content-Type": "application/json" },
});

export async function fetchSongs(mood) {
  const { data } = await api.get("/api/music", { params: { mood } });
  if (!Array.isArray(data)) return [];
  return data.filter((s) => s?.videoId && s?.title);
}

export async function postLike(body) {
  const { data } = await api.post("/api/like", body);
  return data;
}

export async function fetchLiked() {
  const { data } = await api.get("/api/liked");
  if (!Array.isArray(data)) return [];
  return data;
}

export default api;
