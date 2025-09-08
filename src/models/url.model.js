import mongoose from "mongoose";

const interactionSchema = new mongoose.Schema(
  {
    timestamp: { type: Date, default: Date.now },
    referrer: { type: String },
    location: { type: String },
  },
  { _id: false }
);

const shortUrlSchema = new mongoose.Schema(
  {
    shortCode: { type: String, required: true, unique: true, index: true },
    originalUrl: { type: String, required: true },
    expiry: { type: Date, required: true, index: true },
    createdAt: { type: Date, default: Date.now },
    clicks: { type: Number, default: 0 },
    interactions: { type: [interactionSchema], default: [] },
  },
  { versionKey: false }
);

export default mongoose.model("ShortUrl", shortUrlSchema);
