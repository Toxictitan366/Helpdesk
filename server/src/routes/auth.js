import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';
import { protect } from '../middleware/auth.js';

const router = Router();

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });
const session = (u) => ({
  token: jwt.sign({ id: u.id }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: publicUser(u),
});

router.post('/register', asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (![name, email, password].every((v) => typeof v === 'string' && v.trim()))
    return res.status(400).json({ message: 'Name, email and password are required' });
  if (password.length < 8)
    return res.status(400).json({ message: 'Password must be at least 8 characters' });
  // The role is never taken from the request: everyone starts as a student.
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}));

router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string')
    return res.status(400).json({ message: 'Email and password are required' });
  const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Invalid email or password' });
  res.json(session(user));
}));

router.get('/me', protect, (req, res) => res.json(publicUser(req.user)));

export default router;
