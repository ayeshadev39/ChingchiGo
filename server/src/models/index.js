import sequelize from '../config/database.js';
import User from './User.js';
import Driver from './Driver.js';
import Ride from './Ride.js';
import Booking from './Booking.js';
import Review from './Review.js';
import Complaint from './Complaint.js';

// ============ Associations ============

// User ↔ Driver
User.hasOne(Driver, { foreignKey: 'user_id', as: 'driverProfile' });
Driver.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Driver ↔ Ride
Driver.hasMany(Ride, { foreignKey: 'driver_id', as: 'rides' });
Ride.belongsTo(Driver, { foreignKey: 'driver_id', as: 'driver' });

// Ride ↔ Booking
Ride.hasMany(Booking, { foreignKey: 'ride_id', as: 'bookings' });
Booking.belongsTo(Ride, { foreignKey: 'ride_id', as: 'ride' });

// User ↔ Booking
User.hasMany(Booking, { foreignKey: 'passenger_id', as: 'bookings' });
Booking.belongsTo(User, { foreignKey: 'passenger_id', as: 'passenger' });

// Ride ↔ Review
Ride.hasMany(Review, { foreignKey: 'ride_id', as: 'reviews' });
Review.belongsTo(Ride, { foreignKey: 'ride_id', as: 'ride' });

// User ↔ Review (reviewer)
User.hasMany(Review, { foreignKey: 'reviewer_id', as: 'reviewsGiven' });
Review.belongsTo(User, { foreignKey: 'reviewer_id', as: 'reviewer' });

// User ↔ Review (reviewee)
User.hasMany(Review, { foreignKey: 'reviewee_id', as: 'reviewsReceived' });
Review.belongsTo(User, { foreignKey: 'reviewee_id', as: 'reviewee' });

// User ↔ Complaint
User.hasMany(Complaint, { foreignKey: 'user_id', as: 'complaints' });
Complaint.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

export {
  sequelize,
  User,
  Driver,
  Ride,
  Booking,
  Review,
  Complaint,
};