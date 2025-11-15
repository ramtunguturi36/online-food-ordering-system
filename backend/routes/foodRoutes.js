import express from 'express';
import {
  getFoods,
  getFood,
  getCategories,
  createFood,
  updateFood,
  deleteFood,
  toggleAvailability
} from '../controllers/foodController.js';
import { protect, admin } from '../middleware/auth.js';
import { upload, handleMulterError } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getFoods);
router.get('/categories/list', getCategories);
router.get('/:id', getFood);

// Admin routes
router.post('/', protect, admin, upload.single('image'), handleMulterError, createFood);
router.put('/:id', protect, admin, upload.single('image'), handleMulterError, updateFood);
router.delete('/:id', protect, admin, deleteFood);
router.patch('/:id/availability', protect, admin, toggleAvailability);

export default router;
