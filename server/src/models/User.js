import mongoose from 'mongoose';
import { ROLES } from '../utils/permissions.js';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: 'student' },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
