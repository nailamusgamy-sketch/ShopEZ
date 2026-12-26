import jwt from 'jsonwebtoken';
import { User } from '../models/Schema.js';

export async function auth(req, res, next) {
  try {
    const { id, v } = jwt.verify((req.headers.authorization || '').slice(7), process.env.JWT_SECRET);
    const user = await User.findById(id);
    if (user && user.tokenVersion === (v || 0)) req.user = user;
  } catch { /* token tidak valid */ }
  if (!req.user) return res.status(401).json({ message: 'Please log in again' });
  next();
}
export const adminOnly = (req, res, next) =>
  req.user.usertype === 'admin' ? next() : res.status(403).json({ message: 'Admin only' });
