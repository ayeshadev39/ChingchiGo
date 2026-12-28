import Review from '../models/Review.js';
import Ride from '../models/Ride.js';
import User from '../models/User.js';

// Create a review
export const createReview = async (req, res) => {
  try {
    const { ride_id, reviewee_id, rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const ride = await Ride.findByPk(ride_id);
    if (!ride) return res.status(404).json({ message: 'Ride not found' });

    const review = await Review.create({
      ride_id,
      reviewer_id: req.user.id,
      reviewee_id,
      rating,
      comment,
    });

    res.status(201).json({ message: 'Review submitted successfully', review });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get reviews for a user (driver)
export const getUserReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { reviewee_id: req.params.userId },
      include: [{ model: User, as: 'reviewer', attributes: ['name'] }],
      order: [['created_at', 'DESC']],
    });
    res.json({ reviews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get reviews for a ride
export const getRideReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { ride_id: req.params.rideId },
      include: [{ model: User, as: 'reviewer', attributes: ['name'] }],
    });
    res.json({ reviews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};