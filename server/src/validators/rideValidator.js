export const validateRide = (req, res, next) => {
  const { route_from, route_to, total_seats, fare_per_seat } = req.body;
  if (!route_from || !route_to) {
    return res.status(400).json({ message: 'Route from and to are required' });
  }
  if (!total_seats || total_seats < 1) {
    return res.status(400).json({ message: 'Total seats must be at least 1' });
  }
  if (!fare_per_seat || fare_per_seat < 1) {
    return res.status(400).json({ message: 'Fare must be greater than 0' });
  }
  next();
};