import Driver from '../models/Driver.js';
import User from '../models/User.js';
import Ride from '../models/Ride.js';
import Booking from '../models/Booking.js';

export const registerDriver = async (req, res) => {
  try {
    const { cnic, license_number, chingchi_number, total_seats, route } = req.body;

    const existingDriver = await Driver.findOne({ where: { user_id: req.user.id } });
    if (existingDriver) {
      return res.status(400).json({ message: 'Driver profile already exists' });
    }

    const driver = await Driver.create({
      user_id: req.user.id,
      cnic,
      license_number,
      chingchi_number,
      total_seats,
      route,
      is_verified: false,
      status: 'offline',
    });

    res.status(201).json({ message: 'Driver profile created. Waiting for admin verification.', driver });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getDriverProfile = async (req, res) => {
  try {
    const driver = await Driver.findOne({
      where: { user_id: req.user.id },
      include: [{ model: User, as: 'user', attributes: ['name', 'email', 'phone'] }],
    });
    if (!driver) return res.status(404).json({ message: 'Driver profile not found' });
    res.json({ driver });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateDriverStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const driver = await Driver.findOne({ where: { user_id: req.user.id } });
    if (!driver) return res.status(404).json({ message: 'Driver profile not found' });

    await driver.update({ status });
    res.json({ message: `Status updated to ${status}`, driver });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getDriverActiveRides = async (req, res) => {
  try {
    const driver = await Driver.findOne({ where: { user_id: req.user.id } });
    if (!driver) return res.status(404).json({ message: 'Driver not found' });

    const rides = await Ride.findAll({
      where: { driver_id: driver.id },
      include: [{
        model: Booking,
        as: 'bookings',
        include: [{ model: User, as: 'passenger', attributes: ['name', 'phone', 'gender'] }],
      }],
    });

    res.json({ rides });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Complete a ride (mark ride and its bookings as completed)
export const completeRide = async (req, res) => {
  try {
    const driver = await Driver.findOne({ where: { user_id: req.user.id } });
    if (!driver) return res.status(404).json({ message: 'Driver not found' });

    const ride = await Ride.findByPk(req.params.id);
    if (!ride) return res.status(404).json({ message: 'Ride not found' });
    if (ride.driver_id !== driver.id) {
      return res.status(403).json({ message: 'Not your ride' });
    }

    // Mark ride as completed
    await ride.update({ status: 'completed' });

    // Mark all bookings for this ride as completed
    await Booking.update(
      { status: 'completed' },
      { where: { ride_id: ride.id } }
    );

    res.json({ message: 'Ride completed successfully', ride });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};