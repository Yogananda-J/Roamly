const Route = require('../models/Route');
const TripAvailability = require('../models/TripAvailability');
const Booking = require('../models/Booking');

exports.searchRoutes = async (req, res) => {
  try {
    const { from, to, date, type } = req.query;
    
    let query = { isActive: true };
    
    if (from) query.from = new RegExp(from, 'i');
    if (to) query.to = new RegExp(to, 'i');
    if (type) query.type = type;
    
    const routes = await Route.find(query).limit(100);
    
    if (date) {
      const searchDate = new Date(date);
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);
      
      const availabilities = await TripAvailability.find({
        routeId: { $in: routes.map(r => r._id) },
        date: {
          $gte: searchDate,
          $lt: nextDay
        }
      });
      
      // Create availability map
      const availabilityMap = {};
      availabilities.forEach(avail => {
        availabilityMap[avail.routeId.toString()] = avail.availableSeats;
      });
      
      // Add availableSeats to each route
      const routesWithAvailability = routes.map(route => {
        const routeObj = route.toObject();
        routeObj.availableSeats = availabilityMap[route._id.toString()] || route.totalSeats;
        return routeObj;
      });
      
      res.json(routesWithAvailability);
    } else {
      // If no date, return routes with totalSeats as availableSeats
      const routesWithSeats = routes.map(route => {
        const routeObj = route.toObject();
        routeObj.availableSeats = route.totalSeats;
        return routeObj;
      });
      
      res.json(routesWithSeats);
    }
  } catch (error) {
    console.error('Route search error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getRouteById = async (req, res) => {
  try {
    const route = await Route.findById(req.params.id);
    if (!route) {
      return res.status(404).json({ error: 'Route not found' });
    }
    
    const routeObj = route.toObject();
    routeObj.availableSeats = route.totalSeats;
    routeObj.totalSeats = route.totalSeats;
    
    res.json(routeObj);
  } catch (error) {
    console.error('Get route error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Helper function to get or create availability
const getOrCreateAvailability = async (routeId, date, totalSeats) => {
  const existing = await TripAvailability.findOne({ routeId, date });
  
  if (existing) {
    return existing;
  }
  
  // Create new availability record
  const newAvailability = await TripAvailability.create({
    routeId,
    date,
    availableSeats: totalSeats,
    totalSeats
  });
  
  return newAvailability;
};
