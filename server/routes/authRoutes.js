import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { register, login, logout } from '../controllers/authController.js';

const r = Router();
r.post('/register', register);
r.post('/login', login);
r.post('/logout', auth, logout);
export default r;
