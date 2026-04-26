const Route = require('../models/Route');
const TripAvailability = require('../models/TripAvailability');
const Booking = require('../models/Booking');

exports.create = async (req, res) => {
  try {
    const { routeId, date, seatsBooked, passengers } = req.body;
    const userId = req.user?.id || 'guest_user'; // Fallback for testing
    
    console.log('Booking request data:', { routeId, date, seatsBooked, passengers });
    
    // Validate input
    if (!routeId || !date || !seatsBooked || seatsBooked < 1) {
      return res.status(400).json({ error: 'Invalid booking data' });
    }
    
    if (!passengers || passengers.length !== seatsBooked) {
      return res.status(400).json({ error: 'Passenger details required for all seats' });
    }
    
    // Validate and parse date
    let searchDate;
    try {
      searchDate = new Date(date);
      if (isNaN(searchDate.getTime())) {
        return res.status(400).json({ error: 'Invalid date format' });
      }
    } catch (dateError) {
      return res.status(400).json({ error: 'Invalid date format' });
    }
    
    // Get route details
    console.log('Looking for route with ID:', routeId, 'Type:', typeof routeId);
    const route = await Route.findById(routeId);
    if (!route) {
      console.log('Route not found for ID:', routeId);
      return res.status(404).json({ error: 'Route not found' });
    }
    console.log('Found route:', route);
    
    // Get or create availability for this date
    const nextDay = new Date(searchDate);
    nextDay.setDate(nextDay.getDate() + 1);
    
    let availability = await TripAvailability.findOne({
      routeId,
      date: {
        $gte: searchDate,
        $lt: nextDay
      }
    });
    
    if (!availability) {
      // Create availability record if it doesn't exist
      availability = await TripAvailability.create({
        routeId,
        date: searchDate,
        availableSeats: route.totalSeats,
        totalSeats: route.totalSeats
      });
    }
    
    // Calculate total price
    const totalPrice = route.price * seatsBooked;
    
    // ATOMIC: First try to reduce seats, then create booking
    const updatedAvailability = await TripAvailability.findOneAndUpdate(
      { 
        _id: availability._id, 
        availableSeats: { $gte: seatsBooked } 
      },
      { 
        $inc: { availableSeats: -seatsBooked } 
      },
      { new: true }
    );
    
    if (!updatedAvailability) {
      return res.status(400).json({ 
        error: 'Not enough seats available',
        availableSeats: availability.availableSeats,
        requestedSeats: seatsBooked
      });
    }
    
    // Create booking (this will generate booking reference)
    let booking;
    try {
      const bookingData = {
        userId,
        routeId,
        date: searchDate,
        seatsBooked,
        totalPrice,
        passengers
      };
      console.log('Creating booking with data:', bookingData);
      booking = await Booking.create(bookingData);
      console.log('Booking created successfully:', booking);
    } catch (bookingError) {
      console.error('Booking creation error:', bookingError);
      console.error('Validation errors:', bookingError.errors);
      console.error('Error message:', bookingError.message);
      
      // Rollback seat reduction if booking fails
      await TripAvailability.findByIdAndUpdate(
        availability._id,
        { $inc: { availableSeats: seatsBooked } }
      );
      
      return res.status(500).json({ 
        error: 'Failed to create booking',
        details: bookingError.message,
        validationErrors: bookingError.errors 
      });
    }
    
    // Return successful booking with updated availability
    res.status(201).json({
      booking: {
        _id: booking._id,
        bookingReference: booking.bookingReference,
        route: {
          name: route.name,
          from: route.from,
          to: route.to,
          departureTime: route.departureTime,
          arrivalTime: route.arrivalTime,
          duration: route.duration
        },
        date: searchDate,
        seatsBooked,
        totalPrice,
        status: booking.status
      },
      remainingSeats: updatedAvailability.availableSeats
    });
    
  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ error: 'Server error during booking' });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user?.id || 'guest_user'; // Fallback for testing
    
    const bookings = await Booking.find({ userId })
      .populate('routeId', 'name from to departureTime arrivalTime duration price')
      .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const booking = await Booking.findById(id)
      .populate('routeId', 'name from to departureTime arrivalTime duration price description');
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    res.json(booking);
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};
