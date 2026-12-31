export const validateBooking = (req, res, next) => {
  const { ride_id, pickup_location, drop_location } = req.body;
  if (!ride_id || !pickup_location || !drop_location) {
    return res.status(400).json({ message: 'Ride ID, pickup, and drop locations are required' });
  }
  next();
};