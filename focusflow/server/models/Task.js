import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, trim: true, default: "" },
    category: { type: String, trim: true, default: "General" },
    priority: { type: String, enum: ["High", "Medium", "Low"], default: "Medium" },
    status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
    dueDate: { type: Date },
    estimatedMinutes: { type: Number, min: 1, max: 10080 },
    parentTaskId: { type: mongoose.Schema.Types.ObjectId, ref: "Task", default: null },
    completedDate: { type: Date }
  },
  { timestamps: true }
);

taskSchema.index({ userId: 1, status: 1 });
taskSchema.index({ userId: 1, dueDate: 1 });
taskSchema.index({ userId: 1, parentTaskId: 1 });

export default mongoose.model("Task", taskSchema);
