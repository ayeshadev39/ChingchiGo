import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Ride = sequelize.define('Ride', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  driver_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  route_from: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  route_to: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  total_seats: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  booked_seats: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  available_seats: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  fare_per_seat: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  is_women_only: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  departure_time: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING(20),
    defaultValue: 'active',
  },
}, {
  tableName: 'rides',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

export default Ride;