import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { myOrders, checkout, cancelOrder } from '../controllers/orderController.js';

const r = Router();
r.get('/orders', auth, myOrders);
r.post('/orders', auth, checkout);
r.patch('/orders/:id/cancel', auth, cancelOrder);
export default r;
