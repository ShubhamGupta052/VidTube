/* _id string pk
  name string
  description string
  createdAt Date
  updatedAt Date
  videos ObjectId[] videos
  owner ObjectId users*/

import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema(
  {
    name: { type: String, requied: true },
    description: { type: String, requied: true },
    videos: [{ type: Schema.model.ObjectId, ref: "Video" }], //video array is used
    owner: { type: Schema.model.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

export const Playlist = mongoose.model("Playlist", playlistSchema);
