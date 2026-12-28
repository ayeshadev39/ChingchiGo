import express from 'express';
import { 
  verifyDriver, 
  rejectDriver,
  getPendingDrivers, 
  getAllUsers, 
  getAnalytics 
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/pending-drivers', protect, authorize('admin'), getPendingDrivers);
router.patch('/verify-driver/:id', protect, authorize('admin'), verifyDriver);
router.patch('/reject-driver/:id', protect, authorize('admin'), rejectDriver);
router.get('/users', protect, authorize('admin'), getAllUsers);
router.get('/analytics', protect, authorize('admin'), getAnalytics);

export default router;