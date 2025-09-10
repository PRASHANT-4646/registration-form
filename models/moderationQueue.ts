import mongoose, { Schema, model, models } from "mongoose";

const moderationQueueSchema = new Schema({
  submitterId: { type: String, required: true },
  contentType: { type: String, enum: ["text", "image", "url"], required: true },
  contentData: { type: String, required: true },
  status: { type: String, enum: ["pending", "approved", "rejected", "escalated"], default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

export const ModerationQueue = models.ModerationQueue || model("ModerationQueue", moderationQueueSchema);
