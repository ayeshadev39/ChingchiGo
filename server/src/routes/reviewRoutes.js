import express from 'express';
import { createReview, getUserReviews, getRideReviews } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createReview);
router.get('/user/:userId', getUserReviews);
router.get('/ride/:rideId', getRideReviews);

export default router;