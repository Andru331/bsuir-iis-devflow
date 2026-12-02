import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, trim: true, required: true, maxlength: 140 },
  description: { type: String, trim: true, default: '', maxlength: 2000 },
  imageUrl: { type: String, trim: true, default: '', maxlength: 2048 },
}, { timestamps: true, versionKey: false });

export const Project = mongoose.model('Project', projectSchema);
