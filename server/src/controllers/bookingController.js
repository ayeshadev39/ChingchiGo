import Booking from '../models/Booking.js';
import Ride from '../models/Ride.js';
import Driver from '../models/Driver.js';
import User from '../models/User.js';
import { getIO } from '../config/socket.js';

export const createBooking = async (req, res) => {
  try {
    const { ride_id, pickup_location, drop_location } = req.body;

    const ride = await Ride.findByPk(ride_id);
    if (!ride) return res.status(404).json({ message: 'Ride not found' });
    if (ride.available_seats <= 0) return res.status(400).json({ message: 'No seats available' });

    // Women-Only Validation
    if (ride.is_women_only && req.user.gender !== 'female') {
      return res.status(403).json({ message: 'This is a Women-Only ride. Only female passengers can book.' });
    }

    const fare_paid = parseFloat(ride.fare_per_seat);

    const existingBookings = await Booking.count({
      where: { ride_id, status: 'confirmed' },
    });
    const seat_number = existingBookings + 1;

    const booking = await Booking.create({
      ride_id,
      passenger_id: req.user.id,
      pickup_location,
      drop_location,
      seat_number,
      fare_paid,
      status: 'confirmed',
    });

    const newBookedSeats = ride.booked_seats + 1;
    const newAvailableSeats = ride.available_seats - 1;
    const newStatus = newAvailableSeats === 0 ? 'full' : 'active';

    await ride.update({
      booked_seats: newBookedSeats,
      available_seats: newAvailableSeats,
      status: newStatus,
    });

    try {
      const io = getIO();
      io.to(`ride_${ride_id}`).emit('seatUpdated', {
        rideId: ride_id,
        bookedSeats: newBookedSeats,
        availableSeats: newAvailableSeats,
        status: newStatus,
      });
    } catch (socketError) {
      console.error('Socket emit error:', socketError.message);
    }

    res.status(201).json({ message: 'Seat booked successfully', booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getRideBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { ride_id: req.params.rideId },
      include: [{ model: User, as: 'passenger', attributes: ['name', 'phone', 'gender'] }],
    });
    res.json({ bookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { passenger_id: req.user.id },
      include: [{ model: Ride, as: 'ride' }],
      order: [['booking_time', 'DESC']],
    });
    res.json({ bookings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id, {
      include: [{
        model: Ride,
        as: 'ride',
        include: [{
          model: Driver,
          as: 'driver',
          include: [{ model: User, as: 'user', attributes: ['name', 'phone'] }]
        }]
      }],
    });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json({ booking });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};