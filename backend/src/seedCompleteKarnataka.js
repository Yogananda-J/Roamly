const mongoose = require('mongoose');
const Route = require('./models/Route');
const TripAvailability = require('./models/TripAvailability');

// ALL Karnataka cities (complete list)
const karnatakaCities = [
  { name: "Bengaluru", airport: true, code: "BLR" },
  { name: "Mysuru", airport: true, code: "MYQ" },
  { name: "Mangaluru", airport: true, code: "IXE" },
  { name: "Hubli", airport: true, code: "HBX" },
  { name: "Belagavi", airport: true, code: "IXG" },
  { name: "Shivamogga", airport: true, code: "SQK" },
  { name: "Davanagere", airport: false, code: "DVG" },
  { name: "Ballari", airport: false, code: "BEP" },
  { name: "Bidar", airport: false, code: "BIDR" },
  { name: "Gulbarga", airport: false, code: "GBD" },
  { name: "Chitradurga", airport: false, code: "CDG" },
  { name: "Chikballapur", airport: false, code: "CHB" },
  { name: "Kolar", airport: false, code: "KLR" },
  { name: "Tumakuru", airport: false, code: "TKR" },
  { name: "Mandya", airport: false, code: "MDY" },
  { name: "Hassan", airport: false, code: "HSN" },
  { name: "Chikmagalur", airport: false, code: "CMG" },
  { name: "Dakshina Kannada", airport: false, code: "DKA" },
  { name: "Udupi", airport: false, code: "UDI" },
  { name: "Uttara Kannada", airport: false, code: "UKA" },
  { name: "Gadag", airport: false, code: "GDG" },
  { name: "Koppal", airport: false, code: "KPL" },
  { name: "Raichur", airport: false, code: "RCR" },
  { name: "Yadgir", airport: false, code: "YDR" },
  { name: "Vijayanagara", airport: false, code: "VNG" },
  { name: "Kodagu", airport: false, code: "KDG" },
  { name: "Chamarajanagar", airport: false, code: "CGR" },
  { name: "Ramanagara", airport: false, code: "RNG" },
  { name: "Bagalkot", airport: false, code: "BKT" },
  { name: "Bijapur", airport: false, code: "BJP" },
  { name: "Haveri", airport: false, code: "HVR" }
];

// Major Indian cities for connections
const majorCities = [
  { name: "Delhi", airport: true, code: "DEL" },
  { name: "Mumbai", airport: true, code: "BOM" },
  { name: "Chennai", airport: true, code: "MAA" },
  { name: "Kolkata", airport: true, code: "CCU" },
  { name: "Hyderabad", airport: true, code: "HYD" },
  { name: "Bangalore", airport: true, code: "BLR" },
  { name: "Pune", airport: true, code: "PNQ" },
  { name: "Ahmedabad", airport: true, code: "AMD" },
  { name: "Jaipur", airport: true, code: "JAI" },
  { name: "Lucknow", airport: true, code: "LKO" },
  { name: "Kochi", airport: true, code: "COK" },
  { name: "Guwahati", airport: true, code: "GAU" },
  { name: "Bhubaneswar", airport: true, code: "BBI" },
  { name: "Chandigarh", airport: true, code: "IXC" },
  { name: "Goa", airport: true, code: "GOI" },
  { name: "Coimbatore", airport: true, code: "CJB" },
  { name: "Visakhapatnam", airport: true, code: "VTZ" },
  { name: "Indore", airport: true, code: "IDR" },
  { name: "Nagpur", airport: true, code: "NAG" },
  { name: "Thiruvananthapuram", airport: true, code: "TRV" },
  { name: "Bhopal", airport: true, code: "BHO" },
  { name: "Surat", airport: true, code: "STV" },
  { name: "Patna", airport: true, code: "PAT" },
  { name: "Kanpur", airport: false, code: "KNU" },
  { name: "Agra", airport: true, code: "AGR" },
  { name: "Varanasi", airport: true, code: "VNS" },
  { name: "Ludhiana", airport: false, code: "LUH" },
  { name: "Nashik", airport: true, code: "ISK" },
  { name: "Faridabad", airport: false, code: "FDB" },
  { name: "Meerut", airport: false, code: "MUT" },
  { name: "Rajkot", airport: true, code: "RAJ" },
  { name: "Vadodara", airport: true, code: "BDQ" },
  { name: "Amritsar", airport: true, code: "ATQ" },
  { name: "Allahabad", airport: false, code: "IXD" },
  { name: "Jodhpur", airport: true, code: "JDH" },
  { name: "Madurai", airport: true, code: "IXM" },
  { name: "Raipur", airport: true, code: "RPR" },
  { name: "Ranchi", airport: true, code: "IXR" },
  { name: "Gwalior", airport: true, code: "GWL" },
  { name: "Vijayawada", airport: true, code: "VGA" },
  { name: "Tiruchirappalli", airport: true, code: "TRZ" },
  { name: "Kozhikode", airport: true, code: "CCJ" },
  { name: "Warangal", airport: false, code: "WGC" },
  { name: "Dehradun", airport: true, code: "DED" },
  { name: "Srinagar", airport: true, code: "SXR" },
  { name: "Jammu", airport: true, code: "IXJ" },
  { name: "Port Blair", airport: true, code: "IXZ" },
  { name: "Agartala", airport: true, code: "IXA" },
  { name: "Imphal", airport: true, code: "IMF" },
  { name: "Shillong", airport: true, code: "SHL" },
  { name: "Aizawl", airport: true, code: "AJL" },
  { name: "Gangtok", airport: true, code: "GPK" },
  { name: "Kohima", airport: true, code: "KOH" },
  { name: "Itanagar", airport: true, code: "ITR" }
];

// Helper functions
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function calculateDuration(from, to, type) {
  const distance = Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) + 100;
  
  if (type === 'flight') {
    const hours = Math.max(1, Math.floor(distance / 150));
    const minutes = distance % 60;
    return `${hours}h ${minutes}m`;
  } else if (type === 'train') {
    const hours = Math.max(2, Math.floor(distance / 50));
    const minutes = (distance % 50) * 2;
    return `${hours}h ${minutes}m`;
  } else {
    const hours = Math.max(3, Math.floor(distance / 40));
    const minutes = (distance % 40) * 3;
    return `${hours}h ${minutes}m`;
  }
}

function calculateArrivalTime(departureTime, duration) {
  const [depHours, depMinutes] = departureTime.split(':').map(Number);
  const [durHours, durMinutes] = duration.replace('h', ':').replace('m', '').split(':').map(Number);
  
  let totalMinutes = depHours * 60 + depMinutes;
  totalMinutes += durHours * 60 + durMinutes;
  
  const arrivalHours = Math.floor(totalMinutes / 60) % 24;
  const arrivalMinutes = totalMinutes % 60;
  
  return `${arrivalHours.toString().padStart(2, '0')}:${arrivalMinutes.toString().padStart(2, '0')}`;
}

function getPrice(type, distance) {
  if (type === 'bus') {
    return getRandomNumber(300, Math.min(1500, distance * 15));
  } else if (type === 'train') {
    return getRandomNumber(200, Math.min(1200, distance * 12));
  } else {
    return getRandomNumber(3000, Math.min(12000, distance * 100));
  }
}

function getSeats(type) {
  if (type === 'bus') return getRandomNumber(35, 45);
  if (type === 'train') return getRandomNumber(200, 300);
  if (type === 'flight') return getRandomNumber(150, 180);
}

function getDepartureTimes(type) {
  const times = {
    flight: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
    train: ['06:30', '09:15', '14:00', '17:30', '20:45'],
    bus: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00']
  };
  
  return times[type] || times.bus;
}

function createRoute(fromCity, toCity, type, departureTime) {
  const duration = calculateDuration(fromCity.name, toCity.name, type);
  const arrivalTime = calculateArrivalTime(departureTime, duration);
  const distance = Math.abs(fromCity.name.charCodeAt(0) - toCity.name.charCodeAt(0)) + 100;
  
  return {
    name: `${fromCity.name} to ${toCity.name} ${type.charAt(0).toUpperCase() + type.slice(1)}`,
    from: fromCity.name,
    to: toCity.name,
    type: type,
    departureTime: departureTime,
    arrivalTime: arrivalTime,
    duration: duration,
    price: getPrice(type, distance),
    totalSeats: getSeats(type),
    description: `${type.charAt(0).toUpperCase() + type.slice(1)} service from ${fromCity.name} to ${toCity.name} with comfortable amenities`,
    isActive: true
  };
}

function generateKarnatakaConnections() {
  const routes = [];
  
  console.log('Generating Karnataka to major cities connections...');
  
  // Karnataka to major cities
  karnatakaCities.forEach(kCity => {
    majorCities.forEach(mCity => {
      if (kCity.name !== mCity.name) {
        // 🚌 Bus routes (all connections)
        const busDepartures = getDepartureTimes('bus');
        busDepartures.forEach(departure => {
          routes.push(createRoute(kCity, mCity, 'bus', departure));
        });
        
        // 🚆 Train routes (all connections)
        const trainDepartures = getDepartureTimes('train');
        trainDepartures.forEach(departure => {
          routes.push(createRoute(kCity, mCity, 'train', departure));
        });
        
        // ✈️ Flight routes (only if both have airports)
        if (kCity.airport && mCity.airport) {
          const flightDepartures = getDepartureTimes('flight');
          flightDepartures.forEach(departure => {
            routes.push(createRoute(kCity, mCity, 'flight', departure));
          });
        }
      }
    });
  });
  
  // Karnataka internal connections (between Karnataka cities)
  console.log('Generating Karnataka internal connections...');
  for (let i = 0; i < karnatakaCities.length; i++) {
    for (let j = i + 1; j < karnatakaCities.length; j++) {
      const cityA = karnatakaCities[i];
      const cityB = karnatakaCities[j];
      
      // 🚌 Bus routes
      const busDepartures = getDepartureTimes('bus');
      busDepartures.forEach(departure => {
        routes.push(createRoute(cityA, cityB, 'bus', departure));
      });
      
      // 🚆 Train routes
      const trainDepartures = getDepartureTimes('train');
      trainDepartures.forEach(departure => {
        routes.push(createRoute(cityA, cityB, 'train', departure));
      });
      
      // ✈️ Flight routes (only if both have airports)
      if (cityA.airport && cityB.airport) {
        const flightDepartures = getDepartureTimes('flight');
        flightDepartures.forEach(departure => {
          routes.push(createRoute(cityA, cityB, 'flight', departure));
        });
      }
    }
  }
  
  return routes;
}

async function seedCompleteKarnataka() {
  try {
    console.log('Starting complete Karnataka routes seeding...');
    
    // Clear existing routes
    await Route.deleteMany({});
    await TripAvailability.deleteMany({});
    console.log('Cleared existing routes and availability data');
    
    // Generate all routes
    const allRoutes = generateKarnatakaConnections();
    console.log(`Generated ${allRoutes.length} total routes`);
    
    // Insert routes in small batches
    const batchSize = 100;
    const insertedRoutes = [];
    
    for (let i = 0; i < allRoutes.length; i += batchSize) {
      const batch = allRoutes.slice(i, i + batchSize);
      const inserted = await Route.insertMany(batch);
      insertedRoutes.push(...inserted);
      
      if (i % 500 === 0) {
        console.log(`Inserted ${insertedRoutes.length}/${allRoutes.length} routes`);
      }
    }
    
    console.log(`Successfully inserted ${insertedRoutes.length} routes`);
    
    // Create availability for next 7 days (reduced for performance)
    const today = new Date();
    const availabilityData = [];
    
    console.log('Creating availability data for 7 days...');
    
    for (let i = 0; i < 7; i++) {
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
      
      if (i % 2 === 0) {
        console.log(`Created availability for day ${i + 1}/7`);
      }
    }
    
    await TripAvailability.insertMany(availabilityData);
    console.log(`Created availability for ${availabilityData.length} route-date combinations`);
    
    // Statistics
    const routeStats = {};
    insertedRoutes.forEach(route => {
      routeStats[route.type] = (routeStats[route.type] || 0) + 1;
    });
    
    console.log('\n=== ROUTE STATISTICS ===');
    Object.entries(routeStats).forEach(([type, count]) => {
      console.log(`${type.toUpperCase()}: ${count} routes`);
    });
    
    // Karnataka connectivity check
    const karnatakaCityNames = karnatakaCities.map(c => c.name);
    const karnatakaConnections = new Set();
    
    insertedRoutes.forEach(route => {
      if (karnatakaCityNames.includes(route.from)) {
        karnatakaConnections.add(route.to);
      }
    });
    
    console.log(`\n=== KARNATAKA CONNECTIVITY ===`);
    console.log(`Karnataka cities: ${karnatakaCityNames.length}`);
    console.log(`Connected cities: ${karnatakaConnections.size}`);
    console.log(`Karnataka cities in database: ${karnatakaCityNames.filter(name => insertedRoutes.some(r => r.from === name || r.to === name)).length}`);
    
    // Airport routes
    const airportRoutes = insertedRoutes.filter(r => r.type === 'flight');
    const airportCities = new Set();
    airportRoutes.forEach(route => {
      airportCities.add(route.from);
      airportCities.add(route.to);
    });
    
    console.log(`\n=== AIRPORT ROUTES ===`);
    console.log(`Flight routes: ${airportRoutes.length}`);
    console.log(`Airport cities connected: ${airportCities.size}`);
    
    console.log('\n✅ Complete Karnataka routes seeded successfully!');
    
  } catch (error) {
    console.error('Error seeding routes:', error);
  } finally {
    mongoose.disconnect();
  }
}

// Run if called directly
if (require.main === module) {
  mongoose.connect('mongodb://127.0.0.1:27017/travel-booking')
    .then(() => {
      console.log('Connected to MongoDB');
      seedCompleteKarnataka();
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
}

module.exports = seedCompleteKarnataka;
