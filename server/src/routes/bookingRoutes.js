import express from 'express';
import { 
  createBooking, 
  getRideBookings, 
  getMyBookings, 
  getBookingById 
} from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', protect, authorize('passenger'), createBooking);
router.get('/my', protect, authorize('passenger'), getMyBookings);
router.get('/ride/:rideId', protect, authorize('driver'), getRideBookings);
router.get('/:id', protect, getBookingById);

export default router;