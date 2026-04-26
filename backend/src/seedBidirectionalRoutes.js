const mongoose = require('mongoose');
const Route = require('./models/Route');
const TripAvailability = require('./models/TripAvailability');

// Comprehensive bidirectional route data
const bidirectionalRoutes = [
  // Karnataka Internal Routes - Bidirectional
  {
    name: "Bengaluru to Mysuru Express",
    from: "Bengaluru",
    to: "Mysuru",
    type: "bus",
    departureTime: "07:00",
    arrivalTime: "10:00",
    duration: "3h",
    price: 450,
    totalSeats: 45,
    description: "Premium bus service with comfortable seating and WiFi",
    isActive: true
  },
  {
    name: "Mysuru to Bengaluru Express",
    from: "Mysuru", 
    to: "Bengaluru",
    type: "bus",
    departureTime: "08:00",
    arrivalTime: "11:00",
    duration: "3h",
    price: 450,
    totalSeats: 45,
    description: "Premium bus service with comfortable seating and WiFi",
    isActive: true
  },
  {
    name: "Bengaluru to Mysuru Volvo",
    from: "Bengaluru",
    to: "Mysuru",
    type: "bus",
    departureTime: "14:30",
    arrivalTime: "17:30",
    duration: "3h",
    price: 550,
    totalSeats: 40,
    description: "Luxury Volvo with extra legroom and entertainment",
    isActive: true
  },
  {
    name: "Mysuru to Bengaluru Volvo",
    from: "Mysuru",
    to: "Bengaluru",
    type: "bus",
    departureTime: "15:30",
    arrivalTime: "18:30",
    duration: "3h",
    price: 550,
    totalSeats: 40,
    description: "Luxury Volvo with extra legroom and entertainment",
    isActive: true
  },
  {
    name: "Bengaluru to Mangaluru Flight",
    from: "Bengaluru",
    to: "Mangaluru",
    type: "flight",
    departureTime: "07:45",
    arrivalTime: "09:00",
    duration: "1h 15m",
    price: 3200,
    totalSeats: 120,
    description: "Daily flight with scenic coastal views",
    isActive: true
  },
  {
    name: "Mangaluru to Bengaluru Flight",
    from: "Mangaluru",
    to: "Bengaluru",
    type: "flight",
    departureTime: "09:45",
    arrivalTime: "11:00",
    duration: "1h 15m",
    price: 3200,
    totalSeats: 120,
    description: "Daily flight with scenic coastal views",
    isActive: true
  },
  {
    name: "Bengaluru to Hubli Flight",
    from: "Bengaluru",
    to: "Hubli",
    type: "flight",
    departureTime: "09:00",
    arrivalTime: "10:15",
    duration: "1h 15m",
    price: 2800,
    totalSeats: 90,
    description: "Quick flight to North Karnataka",
    isActive: true
  },
  {
    name: "Hubli to Bengaluru Flight",
    from: "Hubli",
    to: "Bengaluru",
    type: "flight",
    departureTime: "10:45",
    arrivalTime: "12:00",
    duration: "1h 15m",
    price: 2800,
    totalSeats: 90,
    description: "Quick flight to North Karnataka",
    isActive: true
  },
  {
    name: "Bengaluru to Delhi Express",
    from: "Bengaluru",
    to: "Delhi",
    type: "flight",
    departureTime: "06:00",
    arrivalTime: "09:15",
    duration: "3h 15m",
    price: 5500,
    totalSeats: 180,
    description: "Early morning flight with full service",
    isActive: true
  },
  {
    name: "Delhi to Bengaluru Express",
    from: "Delhi",
    to: "Bengaluru",
    type: "flight",
    departureTime: "09:30",
    arrivalTime: "12:45",
    duration: "3h 15m",
    price: 5500,
    totalSeats: 180,
    description: "Morning flight with full service",
    isActive: true
  },
  {
    name: "Bengaluru to Delhi Evening",
    from: "Bengaluru",
    to: "Delhi",
    type: "flight",
    departureTime: "18:00",
    arrivalTime: "21:15",
    duration: "3h 15m",
    price: 5800,
    totalSeats: 170,
    description: "Evening flight with dinner service",
    isActive: true
  },
  {
    name: "Delhi to Bengaluru Evening",
    from: "Delhi",
    to: "Bengaluru",
    type: "flight",
    departureTime: "21:00",
    arrivalTime: "00:15+1",
    duration: "3h 15m",
    price: 5800,
    totalSeats: 170,
    description: "Late evening flight with dinner service",
    isActive: true
  },
  {
    name: "Bengaluru to Mumbai Flight",
    from: "Bengaluru",
    to: "Mumbai",
    type: "flight",
    departureTime: "08:30",
    arrivalTime: "10:15",
    duration: "1h 45m",
    price: 4200,
    totalSeats: 160,
    description: "Business route with premium service",
    isActive: true
  },
  {
    name: "Mumbai to Bengaluru Flight",
    from: "Mumbai",
    to: "Bengaluru",
    type: "flight",
    departureTime: "11:00",
    arrivalTime: "12:45",
    duration: "1h 45m",
    price: 4200,
    totalSeats: 160,
    description: "Business route with premium service",
    isActive: true
  },
  {
    name: "Bengaluru to Chennai Flight",
    from: "Bengaluru",
    to: "Chennai",
    type: "flight",
    departureTime: "07:15",
    arrivalTime: "08:45",
    duration: "1h 30m",
    price: 3500,
    totalSeats: 140,
    description: "South India connection flight",
    isActive: true
  },
  {
    name: "Chennai to Bengaluru Flight",
    from: "Chennai",
    to: "Bengaluru",
    type: "flight",
    departureTime: "09:30",
    arrivalTime: "11:00",
    duration: "1h 30m",
    price: 3500,
    totalSeats: 140,
    description: "South India connection flight",
    isActive: true
  },
  {
    name: "Bengaluru to Hyderabad Flight",
    from: "Bengaluru",
    to: "Hyderabad",
    type: "flight",
    departureTime: "10:00",
    arrivalTime: "11:15",
    duration: "1h 15m",
    price: 3200,
    totalSeats: 150,
    description: "Tech hub connection flight",
    isActive: true
  },
  {
    name: "Hyderabad to Bengaluru Flight",
    from: "Hyderabad",
    to: "Bengaluru",
    type: "flight",
    departureTime: "12:00",
    arrivalTime: "13:15",
    duration: "1h 15m",
    price: 3200,
    totalSeats: 150,
    description: "Tech hub connection flight",
    isActive: true
  },
  {
    name: "Bengaluru to Kolkata Flight",
    from: "Bengaluru",
    to: "Kolkata",
    type: "flight",
    departureTime: "06:45",
    arrivalTime: "09:30",
    duration: "2h 45m",
    price: 4800,
    totalSeats: 130,
    description: "East India connection flight",
    isActive: true
  },
  {
    name: "Kolkata to Bengaluru Flight",
    from: "Kolkata",
    to: "Bengaluru",
    type: "flight",
    departureTime: "10:15",
    arrivalTime: "13:00",
    duration: "2h 45m",
    price: 4800,
    totalSeats: 130,
    description: "East India connection flight",
    isActive: true
  },
  // Train Routes - Bidirectional
  {
    name: "Bengaluru to Mysuru Shatabdi",
    from: "Bengaluru",
    to: "Mysuru",
    type: "train",
    departureTime: "06:00",
    arrivalTime: "08:30",
    duration: "2h 30m",
    price: 450,
    totalSeats: 200,
    description: "Premium express train with catering",
    isActive: true
  },
  {
    name: "Mysuru to Bengaluru Shatabdi",
    from: "Mysuru",
    to: "Bengaluru",
    type: "train",
    departureTime: "17:30",
    arrivalTime: "20:00",
    duration: "2h 30m",
    price: 450,
    totalSeats: 200,
    description: "Premium express train with catering",
    isActive: true
  },
  {
    name: "Bengaluru to Hubli Express",
    from: "Bengaluru",
    to: "Hubli",
    type: "train",
    departureTime: "05:45",
    arrivalTime: "12:30",
    duration: "6h 45m",
    price: 520,
    totalSeats: 180,
    description: "Scenic train journey through Karnataka",
    isActive: true
  },
  {
    name: "Hubli to Bengaluru Express",
    from: "Hubli",
    to: "Bengaluru",
    type: "train",
    departureTime: "14:00",
    arrivalTime: "20:45",
    duration: "6h 45m",
    price: 520,
    totalSeats: 180,
    description: "Scenic train journey through Karnataka",
    isActive: true
  },
  {
    name: "Mumbai to Delhi Rajdhani",
    from: "Mumbai",
    to: "Delhi",
    type: "train",
    departureTime: "17:00",
    arrivalTime: "08:30+1",
    duration: "15h 30m",
    price: 1800,
    totalSeats: 250,
    description: "Premium overnight train with full catering",
    isActive: true
  },
  {
    name: "Delhi to Mumbai Rajdhani",
    from: "Delhi",
    to: "Mumbai",
    type: "train",
    departureTime: "16:30",
    arrivalTime: "08:00+1",
    duration: "15h 30m",
    price: 1800,
    totalSeats: 250,
    description: "Premium overnight train with full catering",
    isActive: true
  },
  {
    name: "Chennai to Mumbai Duronto",
    from: "Chennai",
    to: "Mumbai",
    type: "train",
    departureTime: "21:00",
    arrivalTime: "10:30+1",
    duration: "13h 30m",
    price: 1500,
    totalSeats: 220,
    description: "Non-stop superfast express train",
    isActive: true
  },
  {
    name: "Mumbai to Chennai Duronto",
    from: "Mumbai",
    to: "Chennai",
    type: "train",
    departureTime: "20:15",
    arrivalTime: "09:45+1",
    duration: "13h 30m",
    price: 1500,
    totalSeats: 220,
    description: "Non-stop superfast express train",
    isActive: true
  },
  // Bus Routes - Bidirectional
  {
    name: "Mumbai to Pune Volvo",
    from: "Mumbai",
    to: "Pune",
    type: "bus",
    departureTime: "06:00",
    arrivalTime: "09:00",
    duration: "3h",
    price: 650,
    totalSeats: 45,
    description: "Premium Volvo with WiFi and entertainment",
    isActive: true
  },
  {
    name: "Pune to Mumbai Volvo",
    from: "Pune",
    to: "Mumbai",
    type: "bus",
    departureTime: "08:00",
    arrivalTime: "11:00",
    duration: "3h",
    price: 650,
    totalSeats: 45,
    description: "Premium Volvo with WiFi and entertainment",
    isActive: true
  },
  {
    name: "Delhi to Agra Express Bus",
    from: "Delhi",
    to: "Agra",
    type: "bus",
    departureTime: "07:30",
    arrivalTime: "11:00",
    duration: "3h 30m",
    price: 450,
    totalSeats: 40,
    description: "Comfortable bus to Taj Mahal city",
    isActive: true
  },
  {
    name: "Agra to Delhi Express Bus",
    from: "Agra",
    to: "Delhi",
    type: "bus",
    departureTime: "14:00",
    arrivalTime: "17:30",
    duration: "3h 30m",
    price: 450,
    totalSeats: 40,
    description: "Comfortable bus from Taj Mahal city",
    isActive: true
  },
  {
    name: "Hyderabad to Visakhapatnam Bus",
    from: "Hyderabad",
    to: "Visakhapatnam",
    type: "bus",
    departureTime: "20:00",
    arrivalTime: "06:00+1",
    duration: "10h",
    price: 850,
    totalSeats: 38,
    description: "Overnight sleeper bus to coastal city",
    isActive: true
  },
  {
    name: "Visakhapatnam to Hyderabad Bus",
    from: "Visakhapatnam",
    to: "Hyderabad",
    type: "bus",
    departureTime: "19:30",
    arrivalTime: "05:30+1",
    duration: "10h",
    price: 850,
    totalSeats: 38,
    description: "Overnight sleeper bus from coastal city",
    isActive: true
  },
  // Additional Karnataka Routes
  {
    name: "Mangaluru to Mysuru Bus",
    from: "Mangaluru",
    to: "Mysuru",
    type: "bus",
    departureTime: "08:00",
    arrivalTime: "15:00",
    duration: "7h",
    price: 750,
    totalSeats: 36,
    description: "Scenic coastal to palace city journey",
    isActive: true
  },
  {
    name: "Mysuru to Mangaluru Bus",
    from: "Mysuru",
    to: "Mangaluru",
    type: "bus",
    departureTime: "09:00",
    arrivalTime: "16:00",
    duration: "7h",
    price: 750,
    totalSeats: 36,
    description: "Palace city to coastal journey",
    isActive: true
  },
  {
    name: "Belagavi to Hubli Bus",
    from: "Belagavi",
    to: "Hubli",
    type: "bus",
    departureTime: "10:00",
    arrivalTime: "13:30",
    duration: "3h 30m",
    price: 320,
    totalSeats: 40,
    description: "North Karnataka connection",
    isActive: true
  },
  {
    name: "Hubli to Belagavi Bus",
    from: "Hubli",
    to: "Belagavi",
    type: "bus",
    departureTime: "14:30",
    arrivalTime: "18:00",
    duration: "3h 30m",
    price: 320,
    totalSeats: 40,
    description: "North Karnataka return connection",
    isActive: true
  },
  {
    name: "Shivamogga to Bengaluru Bus",
    from: "Shivamogga",
    to: "Bengaluru",
    type: "bus",
    departureTime: "07:00",
    arrivalTime: "11:00",
    duration: "4h",
    price: 480,
    totalSeats: 40,
    description: "Malnad region to capital city",
    isActive: true
  },
  {
    name: "Bengaluru to Shivamogga Bus",
    from: "Bengaluru",
    to: "Shivamogga",
    type: "bus",
    departureTime: "15:00",
    arrivalTime: "19:00",
    duration: "4h",
    price: 480,
    totalSeats: 40,
    description: "Capital to Malnad region",
    isActive: true
  },
  {
    name: "Davanagere to Bengaluru Bus",
    from: "Davanagere",
    to: "Bengaluru",
    type: "bus",
    departureTime: "06:30",
    arrivalTime: "10:30",
    duration: "4h",
    price: 450,
    totalSeats: 44,
    description: "Educational hub to capital",
    isActive: true
  },
  {
    name: "Bengaluru to Davanagere Bus",
    from: "Bengaluru",
    to: "Davanagere",
    type: "bus",
    departureTime: "17:00",
    arrivalTime: "21:00",
    duration: "4h",
    price: 450,
    totalSeats: 44,
    description: "Capital to educational hub",
    isActive: true
  }
];

async function seedBidirectionalRoutes() {
  try {
    // Clear existing routes
    await Route.deleteMany({});
    await TripAvailability.deleteMany({});
    
    console.log('Cleared existing routes and availability data');

    // Debug: Check first route
    console.log('First route:', JSON.stringify(bidirectionalRoutes[0], null, 2));

    // Insert routes one by one to debug
    const insertedRoutes = [];
    for (let i = 0; i < bidirectionalRoutes.length; i++) {
      try {
        const route = await Route.create(bidirectionalRoutes[i]);
        insertedRoutes.push(route);
        console.log(`Inserted route ${i + 1}: ${route.name}`);
      } catch (error) {
        console.error(`Error inserting route ${i + 1}:`, error.message);
        console.log('Route data:', JSON.stringify(bidirectionalRoutes[i], null, 2));
        break;
      }
    }
    console.log(`Inserted ${insertedRoutes.length} bidirectional routes`);

    // Create availability for next 30 days
    const today = new Date();
    const availabilityData = [];

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      insertedRoutes.forEach(route => {
        availabilityData.push({
          routeId: route._id,
          date: date,
          availableSeats: route.totalSeats,
          totalSeats: route.totalSeats
        });
      });
    }

    await TripAvailability.insertMany(availabilityData);
    console.log(`Created availability for ${availabilityData.length} route-date combinations`);

    // Show route statistics
    const routeStats = {};
    insertedRoutes.forEach(route => {
      const key = `${route.from}-${route.to}`;
      routeStats[key] = (routeStats[key] || 0) + 1;
    });

    console.log('\n=== Bidirectional Route Pairs ===');
    Object.entries(routeStats).forEach(([route, count]) => {
      console.log(`${route}: ${count} route(s)`);
    });

    console.log('\nBidirectional routes seeded successfully!');
    
  } catch (error) {
    console.error('Error seeding bidirectional routes:', error);
  } finally {
    mongoose.disconnect();
  }
}

// Run if called directly
if (require.main === module) {
  mongoose.connect('mongodb://127.0.0.1:27017/travel-booking')
    .then(() => {
      console.log('Connected to MongoDB');
      seedBidirectionalRoutes();
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
}

module.exports = seedBidirectionalRoutes;
