const mongoose = require('mongoose');
const Route = require('./models/Route');
const TripAvailability = require('./models/TripAvailability');

// Karnataka-based rich dummy data
const karnatakaRoutes = [
  // Bengaluru to Delhi routes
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
    description: "Early morning flight from Bengaluru to Delhi with comfortable seating and in-flight entertainment",
    isActive: true
  },
  {
    name: "Bengaluru to Delhi Morning Flight",
    from: "Bengaluru",
    to: "Delhi",
    type: "flight", 
    departureTime: "09:30",
    arrivalTime: "12:45",
    duration: "3h 15m",
    price: 6200,
    totalSeats: 160,
    isActive: true
  },
  {
    name: "Bengaluru to Delhi Evening Flight",
    from: "Bengaluru",
    to: "Delhi",
    type: "flight",
    departureTime: "18:00",
    arrivalTime: "21:15", 
    duration: "3h 15m",
    price: 5800,
    totalSeats: 170,
    isActive: true
  },
  {
    name: "Bengaluru to Delhi Night Flight",
    from: "Bengaluru",
    to: "Delhi",
    type: "flight",
    departureTime: "22:00",
    arrivalTime: "01:15+1",
    duration: "3h 15m",
    price: 4900,
    totalSeats: 150,
    isActive: true
  },

  // Bengaluru to Mysuru routes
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
    isActive: true
  },
  {
    name: "Bengaluru to Mysuru Volvo",
    from: "Bengaluru", 
    to: "Mysuru",
    type: "bus",
    departureTime: "09:30",
    arrivalTime: "12:30",
    duration: "3h",
    price: 550,
    totalSeats: 40,
    isActive: true
  },
  {
    name: "Bengaluru to Mysuru Luxury",
    from: "Bengaluru",
    to: "Mysuru", 
    type: "bus",
    departureTime: "14:00",
    arrivalTime: "17:00",
    duration: "3h",
    price: 650,
    totalSeats: 35,
    isActive: true
  },
  {
    name: "Bengaluru to Mysuru Evening",
    from: "Bengaluru",
    to: "Mysuru",
    type: "bus",
    departureTime: "18:30",
    arrivalTime: "21:30",
    duration: "3h",
    price: 480,
    totalSeats: 42,
    isActive: true
  },

  // Mysuru to Bengaluru routes
  {
    name: "Mysuru to Bengaluru Express",
    from: "Mysuru",
    to: "Bengaluru",
    type: "train",
    departureTime: "06:30",
    arrivalTime: "09:00",
    duration: "2h 30m",
    price: 300,
    totalSeats: 200,
    isActive: true
  },
  {
    name: "Mysuru to Bengaluru Shatabdi",
    from: "Mysuru",
    to: "Bengaluru",
    type: "train",
    departureTime: "08:15",
    arrivalTime: "10:45",
    duration: "2h 30m",
    price: 450,
    totalSeats: 180,
    isActive: true
  },
  {
    name: "Mysuru to Bengaluru Intercity",
    from: "Mysuru",
    to: "Bengaluru",
    type: "train",
    departureTime: "14:00",
    arrivalTime: "16:30",
    duration: "2h 30m",
    price: 280,
    totalSeats: 220,
    isActive: true
  },
  {
    name: "Mysuru to Bengaluru Evening",
    from: "Mysuru",
    to: "Bengaluru",
    type: "train",
    departureTime: "18:45",
    arrivalTime: "21:15",
    duration: "2h 30m",
    price: 320,
    totalSeats: 190,
    isActive: true
  },

  // Bengaluru to Mangaluru routes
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
    isActive: true
  },
  {
    name: "Bengaluru to Mangaluru Afternoon",
    from: "Bengaluru",
    to: "Mangaluru",
    type: "flight",
    departureTime: "15:30",
    arrivalTime: "16:45",
    duration: "1h 15m",
    price: 3800,
    totalSeats: 110,
    isActive: true
  },
  {
    name: "Bengaluru to Mangaluru Bus",
    from: "Bengaluru",
    to: "Mangaluru",
    type: "bus",
    departureTime: "08:00",
    arrivalTime: "13:00",
    duration: "5h",
    price: 750,
    totalSeats: 40,
    isActive: true
  },
  {
    name: "Bengaluru to Mangaluru Night Bus",
    from: "Bengaluru",
    to: "Mangaluru",
    type: "bus",
    departureTime: "22:00",
    arrivalTime: "03:00+1",
    duration: "5h",
    price: 850,
    totalSeats: 38,
    isActive: true
  },

  // Hubli to Bengaluru routes
  {
    name: "Hubli to Bengaluru Flight",
    from: "Hubli",
    to: "Bengaluru",
    type: "flight",
    departureTime: "09:00",
    arrivalTime: "10:15",
    duration: "1h 15m",
    price: 2800,
    totalSeats: 90,
    isActive: true
  },
  {
    name: "Hubli to Bengaluru Bus",
    from: "Hubli",
    to: "Bengaluru",
    type: "bus",
    departureTime: "06:30",
    arrivalTime: "12:30",
    duration: "6h",
    price: 650,
    totalSeats: 45,
    isActive: true
  },
  {
    name: "Hubli to Bengaluru Express",
    from: "Hubli",
    to: "Bengaluru",
    type: "train",
    departureTime: "07:15",
    arrivalTime: "14:00",
    duration: "6h 45m",
    price: 420,
    totalSeats: 180,
    isActive: true
  },

  // Belagavi to Bengaluru routes
  {
    name: "Belagavi to Bengaluru Bus",
    from: "Belagavi",
    to: "Bengaluru",
    type: "bus",
    departureTime: "07:00",
    arrivalTime: "11:30",
    duration: "4h 30m",
    price: 550,
    totalSeats: 42,
    isActive: true
  },
  {
    name: "Belagavi to Bengaluru Luxury",
    from: "Belagavi",
    to: "Bengaluru",
    type: "bus",
    departureTime: "14:00",
    arrivalTime: "18:30",
    duration: "4h 30m",
    price: 680,
    totalSeats: 38,
    isActive: true
  },
  {
    name: "Belagavi to Bengaluru Train",
    from: "Belagavi",
    to: "Bengaluru",
    type: "train",
    departureTime: "06:45",
    arrivalTime: "12:15",
    duration: "5h 30m",
    price: 380,
    totalSeats: 160,
    isActive: true
  },

  // Shivamogga to Bengaluru routes
  {
    name: "Shivamogga to Bengaluru Bus",
    from: "Shivamogga",
    to: "Bengaluru",
    type: "bus",
    departureTime: "08:00",
    arrivalTime: "12:00",
    duration: "4h",
    price: 480,
    totalSeats: 40,
    isActive: true
  },
  {
    name: "Shivamogga to Bengaluru Express",
    from: "Shivamogga",
    to: "Bengaluru",
    type: "train",
    departureTime: "06:30",
    arrivalTime: "11:00",
    duration: "4h 30m",
    price: 350,
    totalSeats: 170,
    isActive: true
  },
  {
    name: "Shivamogga to Bengaluru Evening",
    from: "Shivamogga",
    to: "Bengaluru",
    type: "bus",
    departureTime: "17:00",
    arrivalTime: "21:00",
    duration: "4h",
    price: 520,
    totalSeats: 38,
    isActive: true
  },

  // Davangere to Bengaluru routes
  {
    name: "Davanagere to Bengaluru Bus",
    from: "Davanagere",
    to: "Bengaluru",
    type: "bus",
    departureTime: "07:30",
    arrivalTime: "11:30",
    duration: "4h",
    price: 450,
    totalSeats: 44,
    isActive: true
  },
  {
    name: "Davanagere to Bengaluru Train",
    from: "Davanagere",
    to: "Bengaluru",
    type: "train",
    departureTime: "05:45",
    arrivalTime: "10:15",
    duration: "4h 30m",
    price: 320,
    totalSeats: 190,
    isActive: true
  },
  {
    name: "Davanagere to Bengaluru Evening Bus",
    from: "Davanagere",
    to: "Bengaluru",
    type: "bus",
    departureTime: "16:00",
    arrivalTime: "20:00",
    duration: "4h",
    price: 480,
    totalSeats: 40,
    isActive: true
  },

  // Inter-Karnataka routes
  {
    name: "Mysuru to Mangaluru Bus",
    from: "Mysuru",
    to: "Mangaluru",
    type: "bus",
    departureTime: "08:30",
    arrivalTime: "15:30",
    duration: "7h",
    price: 850,
    totalSeats: 36,
    isActive: true
  },
  {
    name: "Mangaluru to Mysuru Bus",
    from: "Mangaluru",
    to: "Mysuru",
    type: "bus",
    departureTime: "09:00",
    arrivalTime: "16:00",
    duration: "7h",
    price: 850,
    totalSeats: 36,
    isActive: true
  },
  {
    name: "Hubli to Mysuru Train",
    from: "Hubli",
    to: "Mysuru",
    type: "train",
    departureTime: "07:00",
    arrivalTime: "14:30",
    duration: "7h 30m",
    price: 520,
    totalSeats: 150,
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
    isActive: true
  }
];

// Add descriptions to all routes
karnatakaRoutes.forEach(route => {
  if (!route.description) {
    if (route.type === 'flight') {
      route.description = `Direct ${route.from} to ${route.to} flight with ${route.duration} duration and comfortable seating`;
    } else if (route.type === 'bus') {
      route.description = `${route.from} to ${route.to} bus service with ${route.duration} journey time and modern amenities`;
    } else if (route.type === 'train') {
      route.description = `${route.from} to ${route.to} train service covering ${route.duration} with scenic views`;
    }
  }
});

async function seedKarnatakaRoutes() {
  try {
    // Clear existing routes
    await Route.deleteMany({});
    await TripAvailability.deleteMany({});
    
    console.log('Cleared existing routes and availability data');

    // Insert routes
    const insertedRoutes = await Route.insertMany(karnatakaRoutes);
    console.log(`Inserted ${insertedRoutes.length} Karnataka routes`);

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

    console.log('Karnataka routes seeded successfully!');
    
  } catch (error) {
    console.error('Error seeding Karnataka routes:', error);
  } finally {
    mongoose.disconnect();
  }
}

// Run if called directly
if (require.main === module) {
  mongoose.connect('mongodb://127.0.0.1:27017/travel-booking')
    .then(() => {
      console.log('Connected to MongoDB');
      seedKarnatakaRoutes();
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
}

module.exports = seedKarnatakaRoutes;
