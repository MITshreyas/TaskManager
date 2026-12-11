import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, trim: true },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date }
}, { timestamps: true, versionKey: false });

export default mongoose.model("Task", taskSchema);
