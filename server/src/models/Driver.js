import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Driver = sequelize.define('Driver', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  cnic: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  license_number: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  chingchi_number: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  total_seats: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  is_verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0.00,
  },
  route: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING(20),
    defaultValue: 'offline',
  },
}, {
  tableName: 'drivers',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

export default Driver;