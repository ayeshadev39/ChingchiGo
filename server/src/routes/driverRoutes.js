import express from 'express';
import { 
  registerDriver, 
  getDriverProfile, 
  updateDriverStatus, 
  getDriverActiveRides,
  completeRide 
} from '../controllers/driverController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/register', protect, registerDriver);
router.get('/profile', protect, getDriverProfile);
router.patch('/status', protect, authorize('driver'), updateDriverStatus);
router.get('/active-rides', protect, authorize('driver'), getDriverActiveRides);
router.patch('/complete-ride/:id', protect, authorize('driver'), completeRide);

export default router;