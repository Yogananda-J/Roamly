const Trip = require('../models/Trip');

exports.search = async (req, res) => {
  const { q, type, minPrice, maxPrice, date, from, to } = req.query;
  const filter = {};
  
  // Transport type filtering
  if (type) filter.type = type;
  
  // Price range filtering
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  
  // Date filtering
  if (date) {
    const searchDate = new Date(date);
    const nextDay = new Date(searchDate);
    nextDay.setDate(nextDay.getDate() + 1);
    filter.departureDate = {
      $gte: searchDate,
      $lt: nextDay
    };
  }
  
  // Route filtering (from/to cities)
  if (from) filter.from = { $regex: from, $options: 'i' };
  if (to) filter.to = { $regex: to, $options: 'i' };
  
  // Text search for general queries
  if (q && !from && !to) {
    filter.$text = { $search: q };
  }
  
  const results = await Trip.find(filter).limit(50);
  res.json(results);
};

exports.getById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }
    res.json(trip);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const data = req.body;
  const trip = await Trip.create(data);
  res.json(trip);
};
