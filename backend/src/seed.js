const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Trip = require('./models/Trip');

dotenv.config();
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/travel-booking';

const data = [
  // ✈️ Flights - Indian Routes with Multiple Dates and Times
  { type: 'flight', title: 'IndiGo IG 001', from: 'BLR', to: 'DEL', price: 5500, seats: 150, description: 'Bangalore to Delhi - Non-stop Flight', departureDate: new Date('2026-05-01'), departureTime: '08:00', arrivalTime: '10:45', duration: '2h 45m' },
  { type: 'flight', title: 'Air India AI 502', from: 'BLR', to: 'DEL', price: 6200, seats: 180, description: 'Bangalore to Delhi - Direct Service', departureDate: new Date('2026-05-01'), departureTime: '14:30', arrivalTime: '17:15', duration: '2h 45m' },
  { type: 'flight', title: 'Vistara UK 603', from: 'BLR', to: 'DEL', price: 7500, seats: 160, description: 'Bangalore to Delhi - Premium Service', departureDate: new Date('2026-05-02'), departureTime: '18:00', arrivalTime: '20:45', duration: '2h 45m' },
  
  { type: 'flight', title: 'SpiceJet SG 201', from: 'BOM', to: 'HYD', price: 4200, seats: 120, description: 'Mumbai to Hyderabad - Direct Flight', departureDate: new Date('2026-05-01'), departureTime: '09:15', arrivalTime: '11:00', duration: '1h 45m' },
  { type: 'flight', title: 'IndiGo IG 205', from: 'BOM', to: 'HYD', price: 3800, seats: 150, description: 'Mumbai to Hyderabad - Budget Flight', departureDate: new Date('2026-05-02'), departureTime: '16:45', arrivalTime: '18:30', duration: '1h 45m' },
  
  { type: 'flight', title: 'Air India AI 301', from: 'MAA', to: 'CCU', price: 6000, seats: 140, description: 'Chennai to Kolkata - Direct Flight', departureDate: new Date('2026-05-01'), departureTime: '11:30', arrivalTime: '14:15', duration: '2h 45m' },
  { type: 'flight', title: 'SpiceJet SG 402', from: 'MAA', to: 'CCU', price: 5500, seats: 120, description: 'Chennai to Kolkata - Economy Flight', departureDate: new Date('2026-05-02'), departureTime: '19:00', arrivalTime: '21:45', duration: '2h 45m' },
  
  { type: 'flight', title: 'Emirates EK 500', from: 'DEL', to: 'DXB', price: 25000, seats: 250, description: 'Delhi to Dubai - International', departureDate: new Date('2026-05-01'), departureTime: '22:30', arrivalTime: '01:30+1', duration: '3h 00m' },
  { type: 'flight', title: 'Air India AI 915', from: 'DEL', to: 'DXB', price: 22000, seats: 200, description: 'Delhi to Dubai - Direct Flight', departureDate: new Date('2026-05-02'), departureTime: '07:00', arrivalTime: '10:00', duration: '3h 00m' },
  
  { type: 'flight', title: 'British Airways BA 139', from: 'BOM', to: 'LHR', price: 55000, seats: 350, description: 'Mumbai to London - International', departureDate: new Date('2026-05-01'), departureTime: '02:30', arrivalTime: '08:00+1', duration: '9h 30m' },
  { type: 'flight', title: 'Air India AI 131', from: 'BOM', to: 'LHR', price: 48000, seats: 300, description: 'Mumbai to London - Direct Flight', departureDate: new Date('2026-05-02'), departureTime: '13:00', arrivalTime: '18:30+1', duration: '9h 30m' },

  // 🚌 Buses - Indian Routes with Multiple Times
  { type: 'bus', title: 'Megabus Express', from: 'Bangalore', to: 'Mysore', price: 500, seats: 45, description: 'Bangalore to Mysore - Volvo AC', departureDate: new Date('2026-05-01'), departureTime: '06:00', arrivalTime: '08:30', duration: '2h 30m' },
  { type: 'bus', title: 'SRS Travels', from: 'Bangalore', to: 'Mysore', price: 450, seats: 40, description: 'Bangalore to Mysore - Semi Sleeper', departureDate: new Date('2026-05-01'), departureTime: '14:00', arrivalTime: '16:30', duration: '2h 30m' },
  { type: 'bus', title: 'VRL Logistics', from: 'Bangalore', to: 'Mysore', price: 600, seats: 35, description: 'Bangalore to Mysore - Luxury Bus', departureDate: new Date('2026-05-02'), departureTime: '20:00', arrivalTime: '22:30', duration: '2h 30m' },
  
  { type: 'bus', title: 'KPN Travels', from: 'Chennai', to: 'Coimbatore', price: 700, seats: 50, description: 'Chennai to Coimbatore - AC Sleeper', departureDate: new Date('2026-05-01'), departureTime: '08:00', arrivalTime: '12:00', duration: '4h 00m' },
  { type: 'bus', title: 'Orange Tours', from: 'Chennai', to: 'Coimbatore', price: 650, seats: 45, description: 'Chennai to Coimbatore - Semi Sleeper', departureDate: new Date('2026-05-01'), departureTime: '15:30', arrivalTime: '19:30', duration: '4h 00m' },
  { type: 'bus', title: 'Parveen Travels', from: 'Chennai', to: 'Coimbatore', price: 800, seats: 40, description: 'Chennai to Coimbatore - Volvo Multi-Axle', departureDate: new Date('2026-05-02'), departureTime: '23:00', arrivalTime: '03:00+1', duration: '4h 00m' },
  
  { type: 'bus', title: 'Orange Tours', from: 'Hyderabad', to: 'Vijayawada', price: 600, seats: 40, description: 'Hyderabad to Vijayawada - AC Bus', departureDate: new Date('2026-05-01'), departureTime: '07:00', arrivalTime: '10:00', duration: '3h 00m' },
  { type: 'bus', title: 'SRS Travels', from: 'Hyderabad', to: 'Vijayawada', price: 550, seats: 45, description: 'Hyderabad to Vijayawada - Express Bus', departureDate: new Date('2026-05-01'), departureTime: '13:30', arrivalTime: '16:30', duration: '3h 00m' },
  { type: 'bus', title: 'Megabus Express', from: 'Hyderabad', to: 'Vijayawada', price: 700, seats: 35, description: 'Hyderabad to Vijayawada - Volvo Bus', departureDate: new Date('2026-05-02'), departureTime: '18:00', arrivalTime: '21:00', duration: '3h 00m' },

  // 🚆 Trains - Indian Routes with Multiple Times
  { type: 'train', title: 'Shatabdi Express 12027', from: 'Chennai', to: 'Bangalore', price: 350, seats: 200, description: 'Chennai to Bangalore - AC Chair Car', departureDate: new Date('2026-05-01'), departureTime: '07:25', arrivalTime: '11:45', duration: '4h 20m' },
  { type: 'train', title: 'Brindavan Express 12637', from: 'Chennai', to: 'Bangalore', price: 280, seats: 180, description: 'Chennai to Bangalore - Express Train', departureDate: new Date('2026-05-01'), departureTime: '15:00', arrivalTime: '21:30', duration: '6h 30m' },
  { type: 'train', title: 'Kaveri Express 16022', from: 'Chennai', to: 'Bangalore', price: 220, seats: 250, description: 'Chennai to Bangalore - Passenger Train', departureDate: new Date('2026-05-02'), departureTime: '20:10', arrivalTime: '02:40+1', duration: '6h 30m' },
  
  { type: 'train', title: 'Taj Express 12002', from: 'Delhi', to: 'Agra', price: 250, seats: 300, description: 'Delhi to Agra - Superfast Express', departureDate: new Date('2026-05-01'), departureTime: '07:05', arrivalTime: '09:35', duration: '2h 30m' },
  { type: 'train', title: 'Gatimaan Express 12050', from: 'Delhi', to: 'Agra', price: 750, seats: 200, description: 'Delhi to Agra - Semi High Speed', departureDate: new Date('2026-05-01'), departureTime: '15:00', arrivalTime: '17:30', duration: '2h 30m' },
  { type: 'train', title: 'Intercity Express 12181', from: 'Delhi', to: 'Agra', price: 180, seats: 280, description: 'Delhi to Agra - Express Train', departureDate: new Date('2026-05-02'), departureTime: '18:20', arrivalTime: '20:50', duration: '2h 30m' },
  
  { type: 'train', title: 'Deccan Queen 12124', from: 'Mumbai', to: 'Pune', price: 200, seats: 250, description: 'Mumbai to Pune - AC Superfast', departureDate: new Date('2026-05-01'), departureTime: '07:20', arrivalTime: '09:45', duration: '2h 25m' },
  { type: 'train', title: 'Sinhagad Express 11010', from: 'Mumbai', to: 'Pune', price: 150, seats: 300, description: 'Mumbai to Pune - Express Train', departureDate: new Date('2026-05-01'), departureTime: '14:30', arrivalTime: '16:55', duration: '2h 25m' },
  { type: 'train', title: 'Intercity Express 12128', from: 'Mumbai', to: 'Pune', price: 250, seats: 200, description: 'Mumbai to Pune - AC Express', departureDate: new Date('2026-05-02'), departureTime: '18:35', arrivalTime: '21:00', duration: '2h 25m' },
];

mongoose.connect(MONGO).then(async () => {
  await Trip.deleteMany({});
  await Trip.create(data);
  console.log('✅ Seeded 20 realistic Indian travel routes!');
  process.exit(0);
});
