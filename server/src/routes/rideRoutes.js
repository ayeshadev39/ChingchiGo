import express from 'express';
import { getNearbyRides, getRideById, createRide, getAvailableRoutes } from '../controllers/rideController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', getNearbyRides);
router.get('/routes', getAvailableRoutes);
router.get('/:id', getRideById);
router.post('/', protect, authorize('driver'), createRide);

export default router;