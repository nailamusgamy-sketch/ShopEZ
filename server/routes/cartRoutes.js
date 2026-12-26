import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { cart, addToCart, removeFromCart } from '../controllers/cartController.js';

const r = Router();
r.get('/cart', auth, cart);
r.post('/cart', auth, addToCart);
r.delete('/cart/:id', auth, removeFromCart);
export default r;
