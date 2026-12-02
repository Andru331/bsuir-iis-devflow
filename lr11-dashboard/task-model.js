import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  completed: { type: Boolean, default: false, required: true },
  seedKey: { type: String, unique: true, sparse: true, select: false },
}, { timestamps: true, versionKey: false });

export const Task = mongoose.model('Task', taskSchema);
export const connect = (uri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/task_tracker_lab11') =>
  mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
