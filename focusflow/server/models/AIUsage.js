import mongoose from "mongoose";

const aiUsageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    feature: { type: String, required: true },
    model: { type: String, required: true },
    inputTokens: { type: Number, default: 0 },
    outputTokens: { type: Number, default: 0 },
    success: { type: Boolean, required: true },
    durationMs: { type: Number, required: true }
  },
  { timestamps: true }
);

aiUsageSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model("AIUsage", aiUsageSchema);
