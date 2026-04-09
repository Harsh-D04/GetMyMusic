import mongoose from "mongoose";

const likedSongSchema = new mongoose.Schema(
  {
    videoId: { type: String, required: true },
    title: { type: String, required: true },
    thumbnail: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: "default" },
  likedSongs: { type: [likedSongSchema], default: [] },
});

export default mongoose.model("User", userSchema);
