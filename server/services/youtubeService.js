import axios from "axios";

const BASE = "https://www.googleapis.com/youtube/v3/search";

const moodQueries = {
  happy: "happy hindi songs playlist",
  sad: "sad bollywood songs",
  energetic: "workout songs english",
  relaxed: "lofi chill beats",
  romantic: "romantic hindi songs",
  vibe: "trending pop hits mix",
};

function sanitizeItem(item) {
  if (!item?.id?.videoId || !item?.snippet) return null;
  const { id, snippet } = item;
  const thumbs = snippet.thumbnails || {};
  const thumbnail =
    thumbs.high?.url ||
    thumbs.medium?.url ||
    thumbs.default?.url ||
    "";
  return {
    videoId: id.videoId,
    title: String(snippet.title || "").slice(0, 500),
    thumbnail,
    channelTitle: String(snippet.channelTitle || "").slice(0, 200),
  };
}

export async function searchByMood(mood, apiKey) {
  const q = moodQueries[mood];
  if (!q) {
    const err = new Error("Invalid mood");
    err.statusCode = 400;
    throw err;
  }
  if (!apiKey) {
    const err = new Error("YouTube API key is not configured");
    err.statusCode = 500;
    throw err;
  }

  let data;
  try {
    const res = await axios.get(BASE, {
      params: {
        part: "snippet",
        maxResults: 20,
        type: "video",
        q,
        key: apiKey,
      },
      timeout: 20000,
    });
    data = res.data;
  } catch (e) {
    const msg =
      e.response?.data?.error?.message || e.message || "YouTube request failed";
    const err = new Error(msg);
    err.statusCode = 502;
    throw err;
  }

  if (data?.error) {
    const msg = data.error.message || "YouTube API error";
    const err = new Error(msg);
    err.statusCode = 502;
    throw err;
  }

  const items = Array.isArray(data?.items) ? data.items : [];
  const seen = new Set();
  const songs = [];
  for (const item of items) {
    const row = sanitizeItem(item);
    if (!row || seen.has(row.videoId)) continue;
    seen.add(row.videoId);
    songs.push(row);
  }
  return songs;
}

export { moodQueries };
