import Driver from '../models/Driver.js';
import User from '../models/User.js';
import Ride from '../models/Ride.js';
import Booking from '../models/Booking.js';

// Verify a driver
export const verifyDriver = async (req, res) => {
  try {
    const driver = await Driver.findByPk(req.params.id);
    if (!driver) return res.status(404).json({ message: 'Driver not found' });

    await driver.update({ is_verified: true });
    res.json({ message: 'Driver verified successfully', driver });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Reject a driver
export const rejectDriver = async (req, res) => {
  try {
    const driver = await Driver.findByPk(req.params.id);
    if (!driver) return res.status(404).json({ message: 'Driver not found' });

    await driver.update({ is_verified: false });
    res.json({ message: 'Driver rejected', driver });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get pending drivers
export const getPendingDrivers = async (req, res) => {
  try {
    const drivers = await Driver.findAll({
      where: { is_verified: false },
      include: [{ model: User, as: 'user', attributes: ['name', 'email', 'phone'] }],
    });
    res.json({ drivers });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json({ users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Analytics
export const getAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalDrivers = await Driver.count();
    const totalRides = await Ride.count();
    const totalBookings = await Booking.count();

    res.json({ totalUsers, totalDrivers, totalRides, totalBookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};