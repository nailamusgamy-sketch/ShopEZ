import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/Schema.js';

const session = u => ({
  token: jwt.sign({ id: u.id, v: u.tokenVersion }, process.env.JWT_SECRET, { expiresIn: '1d' }),
  user: { id: u.id, username: u.username, email: u.email, usertype: u.usertype }
});

export async function register(req, res) {
  const { username, email, password, usertype } = req.body;
  if (typeof password !== 'string' || password.length < 6)
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  const user = await User.create({ username, email, usertype, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: 'Wrong email or password' });
  res.json(session(user));
}

export async function logout(req, res) {
  await User.updateOne({ _id: req.user.id }, { $inc: { tokenVersion: 1 } });
  res.json({ message: 'Logged out' });
}
