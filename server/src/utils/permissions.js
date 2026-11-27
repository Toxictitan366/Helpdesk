export const ROLES = ['student', 'staff', 'admin'];
export const STATUSES = ['open', 'in-progress', 'resolved'];
export const CATEGORIES = ['academic', 'hostel', 'it', 'other'];

export const isStaff = (user) => user.role === 'staff' || user.role === 'admin';

// Students see only their own tickets; staff and admins see all.
export const canAccessTicket = (user, ownerId) =>
  isStaff(user) || String(ownerId) === String(user.id);
