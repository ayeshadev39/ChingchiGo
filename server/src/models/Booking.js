import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Booking = sequelize.define('Booking', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  ride_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  passenger_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  pickup_location: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  pickup_lat: {
    type: DataTypes.DECIMAL(9, 6),
    allowNull: true,
  },
  pickup_lng: {
    type: DataTypes.DECIMAL(9, 6),
    allowNull: true,
  },
  pickup_order: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  drop_location: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  seat_number: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  fare_paid: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING(20),
    defaultValue: 'confirmed',
  },
}, {
  tableName: 'bookings',
  timestamps: true,
  createdAt: 'booking_time',
  updatedAt: 'updated_at',
});

export default Booking;