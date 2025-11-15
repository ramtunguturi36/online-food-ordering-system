import express from 'express';
import {
  createPaymentOrder,
  verifyPayment,
  paymentFailed,
  getMyPayments,
  getAllPayments
} from '../controllers/paymentController.js';
import { protect, admin } from '../middleware/auth.js';
import { paymentLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// User routes
router.post('/create-order', protect, paymentLimiter, createPaymentOrder);
router.post('/verify', protect, verifyPayment);
router.post('/failed', protect, paymentFailed);
router.get('/my-payments', protect, getMyPayments);

// Admin routes
router.get('/all', protect, admin, getAllPayments);

export default router;
