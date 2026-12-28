import { Op } from 'sequelize';
import Ride from '../models/Ride.js';
import Driver from '../models/Driver.js';
import User from '../models/User.js';

// Levenshtein distance (spelling mistake check)
function levenshtein(a, b) {
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

// Fuzzy match (max 2 letter difference)
function isFuzzyMatch(str1, str2, maxDistance = 2) {
  const s1 = str1.toLowerCase().trim();
  const s2 = str2.toLowerCase().trim();
  
  if (s1 === s2) return true;
  if (s1.includes(s2) || s2.includes(s1)) return true;
  
  const distance = levenshtein(s1, s2);
  return distance <= maxDistance;
}

// Route word matching
function routeMatches(rideRoute, searchRoute) {
  const rideWords = rideRoute.toLowerCase().trim().split(' ').filter(w => w.length > 1);
  const searchWords = searchRoute.toLowerCase().trim().split(' ').filter(w => w.length > 1);
  
  return searchWords.every(sw => 
    rideWords.some(rw => isFuzzyMatch(sw, rw, 2))
  );
}

// Get all active rides (fuzzy search)
export const getNearbyRides = async (req, res) => {
  try {
    const { route_from, route_to, women_only } = req.query;
    
    console.log('--- RIDE SEARCH DEBUG ---');
    console.log('Query received:', { route_from, route_to, women_only });
    
    let whereClause = { status: 'active' };
    if (women_only === 'true') {
      whereClause.is_women_only = true;
    }

    const allRides = await Ride.findAll({
      where: whereClause,
      include: [{
        model: Driver,
        as: 'driver',
        include: [{ model: User, as: 'user', attributes: ['name', 'phone'] }]
      }],
      order: [['created_at', 'DESC']],
    });

    let filteredRides = allRides;
    
    if (route_from && route_to) {
      filteredRides = allRides.filter(ride => {
        const fromMatch = routeMatches(ride.route_from, route_from);
        const toMatch = routeMatches(ride.route_to, route_to);
        
        // Both directions check
        const forward = fromMatch && toMatch;
        const reverse = routeMatches(ride.route_from, route_to) && routeMatches(ride.route_to, route_from);
        
        return forward || reverse;
      });
    }

    console.log('Total active rides:', allRides.length);
    console.log('Filtered rides:', filteredRides.length);

    res.json({ rides: filteredRides });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get unique routes for suggestions
export const getAvailableRoutes = async (req, res) => {
  try {
    const rides = await Ride.findAll({
      where: { status: 'active' },
      attributes: ['route_from', 'route_to'],
    });

    const routeSet = new Set();
    rides.forEach(ride => {
      routeSet.add(`${ride.route_from} ➔ ${ride.route_to}`);
    });

    const routes = Array.from(routeSet);
    res.json({ routes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single ride
export const getRideById = async (req, res) => {
  try {
    const ride = await Ride.findByPk(req.params.id, {
      include: [{
        model: Driver,
        as: 'driver',
        include: [{ model: User, as: 'user', attributes: ['name', 'phone'] }]
      }],
    });

    if (!ride) return res.status(404).json({ message: 'Ride not found' });
    res.json({ ride });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create ride (Driver only)
export const createRide = async (req, res) => {
  try {
    const { route_from, route_to, total_seats, fare_per_seat, is_women_only, departure_time } = req.body;

    const driver = await Driver.findOne({ where: { user_id: req.user.id } });
    if (!driver) return res.status(404).json({ message: 'Driver profile not found' });
    if (!driver.is_verified) return res.status(403).json({ message: 'Driver is not verified yet' });

    const ride = await Ride.create({
      driver_id: driver.id,
      route_from,
      route_to,
      total_seats,
      available_seats: total_seats,
      fare_per_seat,
      is_women_only: is_women_only || false,
      departure_time,
      status: 'active',
    });

    res.status(201).json({ message: 'Ride created successfully', ride });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};