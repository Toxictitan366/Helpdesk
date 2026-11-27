import { Router } from 'express';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';
import { protect, allowRoles } from '../middleware/auth.js';
import { ROLES } from '../utils/permissions.js';

const router = Router();
router.use(protect, allowRoles('admin'));

router.get('/', asyncHandler(async (req, res) => {
  res.json(await User.find().sort('name'));
}));

router.patch('/:id/role', asyncHandler(async (req, res) => {
  if (!ROLES.includes(req.body.role)) return res.status(400).json({ message: 'Invalid role' });
  if (req.params.id === req.user.id)
    return res.status(400).json({ message: 'You cannot change your own role' });
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}));

export default router;
