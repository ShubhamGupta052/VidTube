/*
_id string primery_key
   videoFile string
   thumbnail string
   owner ObjectId users
   title string
   description string
   duration number
   views number 
   isPublished boolean
   createdAt Date
   updatedAt Date
*/

import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const videoSchema = new Schema(
  {
    videoFile: {
      type: String,
      requied: true,
    },
    thumbnail: {
      type: String,
      requied: true,
    },
    owner: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    title: {
      type: String,
      requied: true,
    },
    description: {
      type: String,
      requied: true,
    },
    duration: {
      type: Number,
      requied: true,
    },
    views: {
      type: Number,
      requied: true,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      requied: true,
    },
  },
  {
    timestamps: true,
  },
);

videoSchema.plugin(mongooseAggregatePaginate);
export const Video = mongoose.model("Video", videoSchema);
