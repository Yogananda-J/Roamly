const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Route = require('./models/Route');

dotenv.config();
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travel-booking';

const routes = [
  // ✈️ Flights - Indian Routes (Recurring Daily)
  { 
    name: 'IndiGo IG 001', 
    type: 'flight', 
    from: 'Bangalore', 
    to: 'Delhi', 
    price: 5500, 
    totalSeats: 150, 
    departureTime: '08:00', 
    arrivalTime: '10:45', 
    duration: '2h 45m',
    description: 'Bangalore to Delhi - Non-stop Flight',
    isActive: true
  },
  { 
    name: 'Air India AI 502', 
    type: 'flight', 
    from: 'Bangalore', 
    to: 'Delhi', 
    price: 6200, 
    totalSeats: 180, 
    departureTime: '14:30', 
    arrivalTime: '17:15', 
    duration: '2h 45m',
    description: 'Bangalore to Delhi - Direct Service',
    isActive: true
  },
  { 
    name: 'Vistara UK 603', 
    type: 'flight', 
    from: 'Bangalore', 
    to: 'Delhi', 
    price: 7500, 
    totalSeats: 160, 
    departureTime: '18:00', 
    arrivalTime: '20:45', 
    duration: '2h 45m',
    description: 'Bangalore to Delhi - Premium Service',
    isActive: true
  },
  
  { 
    name: 'SpiceJet SG 201', 
    type: 'flight', 
    from: 'Mumbai', 
    to: 'Hyderabad', 
    price: 4200, 
    totalSeats: 120, 
    departureTime: '09:15', 
    arrivalTime: '11:00', 
    duration: '1h 45m',
    description: 'Mumbai to Hyderabad - Direct Flight',
    isActive: true
  },
  { 
    name: 'IndiGo IG 205', 
    type: 'flight', 
    from: 'Mumbai', 
    to: 'Hyderabad', 
    price: 3800, 
    totalSeats: 150, 
    departureTime: '16:45', 
    arrivalTime: '18:30', 
    duration: '1h 45m',
    description: 'Mumbai to Hyderabad - Budget Flight',
    isActive: true
  },
  
  { 
    name: 'Air India AI 301', 
    type: 'flight', 
    from: 'Chennai', 
    to: 'Kolkata', 
    price: 6000, 
    totalSeats: 140, 
    departureTime: '11:30', 
    arrivalTime: '14:15', 
    duration: '2h 45m',
    description: 'Chennai to Kolkata - Direct Flight',
    isActive: true
  },
  { 
    name: 'SpiceJet SG 402', 
    type: 'flight', 
    from: 'Chennai', 
    to: 'Kolkata', 
    price: 5500, 
    totalSeats: 120, 
    departureTime: '19:00', 
    arrivalTime: '21:45', 
    duration: '2h 45m',
    description: 'Chennai to Kolkata - Economy Flight',
    isActive: true
  },
  
  { 
    name: 'Emirates EK 500', 
    type: 'flight', 
    from: 'Delhi', 
    to: 'Dubai', 
    price: 25000, 
    totalSeats: 250, 
    departureTime: '22:30', 
    arrivalTime: '01:30+1', 
    duration: '3h 00m',
    description: 'Delhi to Dubai - International',
    isActive: true
  },
  { 
    name: 'Air India AI 915', 
    type: 'flight', 
    from: 'Delhi', 
    to: 'Dubai', 
    price: 22000, 
    totalSeats: 200, 
    departureTime: '07:00', 
    arrivalTime: '10:00', 
    duration: '3h 00m',
    description: 'Delhi to Dubai - Direct Flight',
    isActive: true
  },

  // 🚌 Buses - Indian Routes (Recurring Daily)
  { 
    name: 'Megabus Express', 
    type: 'bus', 
    from: 'Bangalore', 
    to: 'Mysore', 
    price: 500, 
    totalSeats: 45, 
    departureTime: '06:00', 
    arrivalTime: '08:30', 
    duration: '2h 30m',
    description: 'Bangalore to Mysore - Volvo AC',
    isActive: true
  },
  { 
    name: 'SRS Travels', 
    type: 'bus', 
    from: 'Bangalore', 
    to: 'Mysore', 
    price: 450, 
    totalSeats: 40, 
    departureTime: '14:00', 
    arrivalTime: '16:30', 
    duration: '2h 30m',
    description: 'Bangalore to Mysore - Semi Sleeper',
    isActive: true
  },
  { 
    name: 'VRL Logistics', 
    type: 'bus', 
    from: 'Bangalore', 
    to: 'Mysore', 
    price: 600, 
    totalSeats: 35, 
    departureTime: '20:00', 
    arrivalTime: '22:30', 
    duration: '2h 30m',
    description: 'Bangalore to Mysore - Luxury Bus',
    isActive: true
  },
  
  { 
    name: 'KPN Travels', 
    type: 'bus', 
    from: 'Chennai', 
    to: 'Coimbatore', 
    price: 700, 
    totalSeats: 50, 
    departureTime: '08:00', 
    arrivalTime: '12:00', 
    duration: '4h 00m',
    description: 'Chennai to Coimbatore - AC Sleeper',
    isActive: true
  },
  { 
    name: 'Orange Tours', 
    type: 'bus', 
    from: 'Chennai', 
    to: 'Coimbatore', 
    price: 650, 
    totalSeats: 45, 
    departureTime: '15:30', 
    arrivalTime: '19:30', 
    duration: '4h 00m',
    description: 'Chennai to Coimbatore - Semi Sleeper',
    isActive: true
  },
  { 
    name: 'Parveen Travels', 
    type: 'bus', 
    from: 'Chennai', 
    to: 'Coimbatore', 
    price: 800, 
    totalSeats: 40, 
    departureTime: '23:00', 
    arrivalTime: '03:00+1', 
    duration: '4h 00m',
    description: 'Chennai to Coimbatore - Volvo Multi-Axle',
    isActive: true
  },
  
  { 
    name: 'Orange Tours', 
    type: 'bus', 
    from: 'Hyderabad', 
    to: 'Vijayawada', 
    price: 600, 
    totalSeats: 40, 
    departureTime: '07:00', 
    arrivalTime: '10:00', 
    duration: '3h 00m',
    description: 'Hyderabad to Vijayawada - AC Bus',
    isActive: true
  },
  { 
    name: 'SRS Travels', 
    type: 'bus', 
    from: 'Hyderabad', 
    to: 'Vijayawada', 
    price: 550, 
    totalSeats: 45, 
    departureTime: '13:30', 
    arrivalTime: '16:30', 
    duration: '3h 00m',
    description: 'Hyderabad to Vijayawada - Express Bus',
    isActive: true
  },

  // 🚆 Trains - Indian Routes (Recurring Daily)
  { 
    name: 'Shatabdi Express 12027', 
    type: 'train', 
    from: 'Chennai', 
    to: 'Bangalore', 
    price: 350, 
    totalSeats: 200, 
    departureTime: '07:25', 
    arrivalTime: '11:45', 
    duration: '4h 20m',
    description: 'Chennai to Bangalore - AC Chair Car',
    isActive: true
  },
  { 
    name: 'Brindavan Express 12637', 
    type: 'train', 
    from: 'Chennai', 
    to: 'Bangalore', 
    price: 280, 
    totalSeats: 180, 
    departureTime: '15:00', 
    arrivalTime: '21:30', 
    duration: '6h 30m',
    description: 'Chennai to Bangalore - Express Train',
    isActive: true
  },
  { 
    name: 'Kaveri Express 16022', 
    type: 'train', 
    from: 'Chennai', 
    to: 'Bangalore', 
    price: 220, 
    totalSeats: 250, 
    departureTime: '20:10', 
    arrivalTime: '02:40+1', 
    duration: '6h 30m',
    description: 'Chennai to Bangalore - Passenger Train',
    isActive: true
  },
  
  { 
    name: 'Taj Express 12002', 
    type: 'train', 
    from: 'Delhi', 
    to: 'Agra', 
    price: 250, 
    totalSeats: 300, 
    departureTime: '07:05', 
    arrivalTime: '09:35', 
    duration: '2h 30m',
    description: 'Delhi to Agra - Superfast Express',
    isActive: true
  },
  { 
    name: 'Gatimaan Express 12050', 
    type: 'train', 
    from: 'Delhi', 
    to: 'Agra', 
    price: 750, 
    totalSeats: 200, 
    departureTime: '15:00', 
    arrivalTime: '17:30', 
    duration: '2h 30m',
    description: 'Delhi to Agra - Semi High Speed',
    isActive: true
  },
  { 
    name: 'Intercity Express 12181', 
    type: 'train', 
    from: 'Delhi', 
    to: 'Agra', 
    price: 180, 
    totalSeats: 280, 
    departureTime: '18:20', 
    arrivalTime: '20:50', 
    duration: '2h 30m',
    description: 'Delhi to Agra - Express Train',
    isActive: true
  },
  
  { 
    name: 'Deccan Queen 12124', 
    type: 'train', 
    from: 'Mumbai', 
    to: 'Pune', 
    price: 200, 
    totalSeats: 250, 
    departureTime: '07:20', 
    arrivalTime: '09:45', 
    duration: '2h 25m',
    description: 'Mumbai to Pune - AC Superfast',
    isActive: true
  },
  { 
    name: 'Sinhagad Express 11010', 
    type: 'train', 
    from: 'Mumbai', 
    to: 'Pune', 
    price: 150, 
    totalSeats: 300, 
    departureTime: '14:30', 
    arrivalTime: '16:55', 
    duration: '2h 25m',
    description: 'Mumbai to Pune - Express Train',
    isActive: true
  },
  { 
    name: 'Intercity Express 12128', 
    type: 'train', 
    from: 'Mumbai', 
    to: 'Pune', 
    price: 250, 
    totalSeats: 200, 
    departureTime: '18:35', 
    arrivalTime: '21:00', 
    duration: '2h 25m',
    description: 'Mumbai to Pune - AC Express',
    isActive: true
  },
];

mongoose.connect(MONGO).then(async () => {
  await Route.deleteMany({});
  await Route.create(routes);
  console.log('✅ Seeded 25 recurring Indian travel routes!');
  process.exit(0);
});
