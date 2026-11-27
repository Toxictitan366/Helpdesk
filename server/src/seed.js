// Creates the first admin account.
import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from './models/User.js';
import { connectDB } from './config/db.js';

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in .env');
  process.exit(1);
}

await connectDB();
const email = ADMIN_EMAIL.toLowerCase().trim();
if (await User.findOne({ email })) {
  console.log('That email already exists; nothing changed.');
} else {
  await User.create({ name: 'Admin', email, role: 'admin', password: await bcrypt.hash(ADMIN_PASSWORD, 10) });
  console.log('Admin created.');
}
await mongoose.disconnect();
