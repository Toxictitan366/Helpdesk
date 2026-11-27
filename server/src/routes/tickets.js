import { Router } from 'express';
import Ticket from '../models/Ticket.js';
import asyncHandler from '../utils/asyncHandler.js';
import { protect, allowRoles } from '../middleware/auth.js';
import { isStaff, canAccessTicket, STATUSES } from '../utils/permissions.js';

const router = Router();
router.use(protect);

const populate = (query) =>
  query.populate('createdBy', 'name').populate('comments.author', 'name role');

// Loads the ticket and enforces ownership.
const loadTicket = asyncHandler(async (req, res, next) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket || !canAccessTicket(req.user, ticket.createdBy))
    return res.status(404).json({ message: 'Ticket not found' });
  req.ticket = ticket;
  next();
});

router.get('/', asyncHandler(async (req, res) => {
  const filter = isStaff(req.user) ? {} : { createdBy: req.user.id };
  if (STATUSES.includes(req.query.status)) filter.status = req.query.status;
  res.json(await populate(Ticket.find(filter).sort('-createdAt')));
}));

router.post('/', asyncHandler(async (req, res) => {
  const { title, description, category } = req.body;
  const ticket = await Ticket.create({ title, description, category, createdBy: req.user.id });
  res.status(201).json(await populate(Ticket.findById(ticket.id)));
}));

router.patch('/:id/status', allowRoles('staff', 'admin'), loadTicket, asyncHandler(async (req, res) => {
  if (!STATUSES.includes(req.body.status))
    return res.status(400).json({ message: 'Invalid status' });
  req.ticket.status = req.body.status;
  await req.ticket.save();
  res.json(await populate(Ticket.findById(req.ticket.id)));
}));

router.post('/:id/comments', loadTicket, asyncHandler(async (req, res) => {
  req.ticket.comments.push({ author: req.user.id, text: req.body.text });
  await req.ticket.save();
  res.status(201).json(await populate(Ticket.findById(req.ticket.id)));
}));

router.delete('/:id', allowRoles('admin'), loadTicket, asyncHandler(async (req, res) => {
  await req.ticket.deleteOne();
  res.status(204).end();
}));

export default router;
