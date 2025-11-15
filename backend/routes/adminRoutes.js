import express from 'express';
import {
  getDashboardStats,
  getAllUsers,
  getUserDetails,
  toggleUserStatus,
  getSalesReport
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// All routes require admin access
router.use(protect, admin);

router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.get('/users/:id', getUserDetails);
router.patch('/users/:id/toggle-status', toggleUserStatus);
router.get('/reports/sales', getSalesReport);

export default router;
