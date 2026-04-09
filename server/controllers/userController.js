import User from "../models/User.js";

const DEFAULT_KEY = "default";

export async function likeSong(req, res, next) {
  try {
    const { videoId, title, thumbnail } = req.body || {};
    const vid = String(videoId || "").trim();
    const ttl = String(title || "").trim();
    const thumb = String(thumbnail || "").trim();

    if (!vid || !ttl || !thumb) {
      return res.status(400).json({ message: "videoId, title, and thumbnail are required" });
    }

    const user = await User.findOneAndUpdate(
      { key: DEFAULT_KEY },
      { $setOnInsert: { key: DEFAULT_KEY, likedSongs: [] } },
      { upsert: true, new: true }
    );

    const exists = user.likedSongs.some((s) => s.videoId === vid);
    if (!exists) {
      user.likedSongs.unshift({
        videoId: vid,
        title: ttl.slice(0, 500),
        thumbnail: thumb.slice(0, 2000),
        createdAt: new Date(),
      });
      await user.save();
    }

    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
}

export async function getLiked(req, res, next) {
  try {
    let user = await User.findOne({ key: DEFAULT_KEY });
    if (!user) {
      user = await User.create({ key: DEFAULT_KEY, likedSongs: [] });
    }
    res.json(user.likedSongs || []);
  } catch (e) {
    next(e);
  }
}
