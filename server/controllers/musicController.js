import { searchByMood } from "../services/youtubeService.js";

export async function getMusic(req, res, next) {
  try {
    const mood = String(req.query.mood || "")
      .trim()
      .toLowerCase();
    if (!mood) {
      return res.status(400).json({ message: "mood query required" });
    }
    const apiKey = process.env.YOUTUBE_API_KEY;
    const songs = await searchByMood(mood, apiKey);
    res.json(songs);
  } catch (e) {
    if (e.statusCode) res.status(e.statusCode);
    next(e);
  }
}
