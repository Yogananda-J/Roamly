const mongoose = require('mongoose');
const Route = require('./models/Route');
const TripAvailability = require('./models/TripAvailability');

// Optimized dataset with major cities only
const statesData = [
  {
    name: "Karnataka",
    cities: [
      { name: "Bengaluru", airport: true, code: "BLR" },
      { name: "Mysuru", airport: true, code: "MYQ" },
      { name: "Mangaluru", airport: true, code: "IXE" },
      { name: "Hubli", airport: true, code: "HBX" },
      { name: "Belagavi", airport: true, code: "IXG" },
      { name: "Shivamogga", airport: true, code: "SQK" },
      { name: "Davanagere", airport: false, code: "DVG" }
    ]
  },
  {
    name: "Andhra Pradesh",
    cities: [
      { name: "Hyderabad", airport: true, code: "HYD" },
      { name: "Visakhapatnam", airport: true, code: "VTZ" },
      { name: "Vijayawada", airport: true, code: "VGA" }
    ]
  },
  {
    name: "Assam",
    cities: [
      { name: "Guwahati", airport: true, code: "GAU" },
      { name: "Dibrugarh", airport: true, code: "DIB" }
    ]
  },
  {
    name: "Bihar",
    cities: [
      { name: "Patna", airport: true, code: "PAT" },
      { name: "Gaya", airport: true, code: "GAY" }
    ]
  },
  {
    name: "Chhattisgarh",
    cities: [
      { name: "Raipur", airport: true, code: "RPR" },
      { name: "Bilaspur", airport: true, code: "PAB" }
    ]
  },
  {
    name: "Goa",
    cities: [
      { name: "Panaji", airport: false, code: "GOI" },
      { name: "Vasco", airport: true, code: "GOI" }
    ]
  },
  {
    name: "Gujarat",
    cities: [
      { name: "Ahmedabad", airport: true, code: "AMD" },
      { name: "Surat", airport: true, code: "STV" },
      { name: "Vadodara", airport: true, code: "BDQ" },
      { name: "Rajkot", airport: true, code: "RAJ" }
    ]
  },
  {
    name: "Haryana",
    cities: [
      { name: "Gurugram", airport: false, code: "GUR" },
      { name: "Faridabad", airport: false, code: "FDB" }
    ]
  },
  {
    name: "Himachal Pradesh",
    cities: [
      { name: "Shimla", airport: true, code: "SLV" },
      { name: "Manali", airport: false, code: "KUU" }
    ]
  },
  {
    name: "Jharkhand",
    cities: [
      { name: "Ranchi", airport: true, code: "IXR" },
      { name: "Jamshedpur", airport: false, code: "JSR" }
    ]
  },
  {
    name: "Kerala",
    cities: [
      { name: "Thiruvananthapuram", airport: true, code: "TRV" },
      { name: "Kochi", airport: true, code: "COK" },
      { name: "Kozhikode", airport: true, code: "CCJ" }
    ]
  },
  {
    name: "Madhya Pradesh",
    cities: [
      { name: "Bhopal", airport: true, code: "BHO" },
      { name: "Indore", airport: true, code: "IDR" },
      { name: "Gwalior", airport: true, code: "GWL" }
    ]
  },
  {
    name: "Maharashtra",
    cities: [
      { name: "Mumbai", airport: true, code: "BOM" },
      { name: "Pune", airport: true, code: "PNQ" },
      { name: "Nagpur", airport: true, code: "NAG" },
      { name: "Nashik", airport: true, code: "ISK" }
    ]
  },
  {
    name: "Odisha",
    cities: [
      { name: "Bhubaneswar", airport: true, code: "BBI" },
      { name: "Cuttack", airport: false, code: "CTK" }
    ]
  },
  {
    name: "Punjab",
    cities: [
      { name: "Chandigarh", airport: true, code: "IXC" },
      { name: "Amritsar", airport: true, code: "ATQ" },
      { name: "Ludhiana", airport: false, code: "LUH" }
    ]
  },
  {
    name: "Rajasthan",
    cities: [
      { name: "Jaipur", airport: true, code: "JAI" },
      { name: "Udaipur", airport: true, code: "UDR" },
      { name: "Jodhpur", airport: true, code: "JDH" }
    ]
  },
  {
    name: "Tamil Nadu",
    cities: [
      { name: "Chennai", airport: true, code: "MAA" },
      { name: "Coimbatore", airport: true, code: "CJB" },
      { name: "Madurai", airport: true, code: "IXM" }
    ]
  },
  {
    name: "Telangana",
    cities: [
      { name: "Hyderabad", airport: true, code: "HYD" },
      { name: "Warangal", airport: false, code: "WGC" }
    ]
  },
  {
    name: "Uttar Pradesh",
    cities: [
      { name: "Lucknow", airport: true, code: "LKO" },
      { name: "Kanpur", airport: false, code: "KNU" },
      { name: "Agra", airport: true, code: "AGR" },
      { name: "Varanasi", airport: true, code: "VNS" }
    ]
  },
  {
    name: "Uttarakhand",
    cities: [
      { name: "Dehradun", airport: true, code: "DED" },
      { name: "Haridwar", airport: false, code: "HDW" }
    ]
  },
  {
    name: "West Bengal",
    cities: [
      { name: "Kolkata", airport: true, code: "CCU" },
      { name: "Siliguri", airport: true, code: "IXB" }
    ]
  },
  {
    name: "Delhi",
    cities: [
      { name: "Delhi", airport: true, code: "DEL" }
    ]
  },
  {
    name: "Jammu & Kashmir",
    cities: [
      { name: "Srinagar", airport: true, code: "SXR" },
      { name: "Jammu", airport: true, code: "IXJ" }
    ]
  }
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

function createRoute(fromCity, toCity, fromState, toState, type, departureTime) {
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

function generateRoutesForStatePair(stateA, stateB) {
  const routes = [];
  const routeKeys = new Set();
  
  // Generate routes between all cities of stateA and stateB
  stateA.cities.forEach(cityA => {
    stateB.cities.forEach(cityB => {
      if (cityA.name !== cityB.name) {
        const routeKey = `${cityA.name}-${cityB.name}`;
        
        if (!routeKeys.has(routeKey)) {
          routeKeys.add(routeKey);
          
          // 🚌 Bus routes (all cities)
          const busDepartures = getDepartureTimes('bus');
          busDepartures.forEach(departure => {
            routes.push(createRoute(cityA, cityB, stateA.name, stateB.name, 'bus', departure));
          });
          
          // 🚆 Train routes (all cities)
          const trainDepartures = getDepartureTimes('train');
          trainDepartures.forEach(departure => {
            routes.push(createRoute(cityA, cityB, stateA.name, stateB.name, 'train', departure));
          });
          
          // ✈️ Flight routes (only if both have airports)
          if (cityA.airport && cityB.airport) {
            const flightDepartures = getDepartureTimes('flight');
            flightDepartures.forEach(departure => {
              routes.push(createRoute(cityA, cityB, stateA.name, stateB.name, 'flight', departure));
            });
          }
        }
      }
    });
  });
  
  return routes;
}

async function seedOptimizedIndiaRoutes() {
  try {
    console.log('Starting optimized India routes seeding...');
    
    // Clear existing routes
    await Route.deleteMany({});
    await TripAvailability.deleteMany({});
    console.log('Cleared existing routes and availability data');
    
    const allRoutes = [];
    
    // Generate routes for Karnataka to all other states (bidirectional)
    const karnataka = statesData.find(s => s.name === 'Karnataka');
    const otherStates = statesData.filter(s => s.name !== 'Karnataka');
    
    console.log('Generating Karnataka connections...');
    otherStates.forEach(state => {
      const routes = generateRoutesForStatePair(karnataka, state);
      allRoutes.push(...routes);
      console.log(`Generated ${routes.length} routes for Karnataka ↔ ${state.name}`);
    });
    
    // Generate routes between major metro cities
    const metroStates = statesData.filter(s => 
      ['Maharashtra', 'Delhi', 'Tamil Nadu', 'West Bengal', 'Gujarat', 'Uttar Pradesh'].includes(s.name)
    );
    
    console.log('Generating metro connections...');
    for (let i = 0; i < metroStates.length; i++) {
      for (let j = i + 1; j < metroStates.length; j++) {
        const routes = generateRoutesForStatePair(metroStates[i], metroStates[j]);
        allRoutes.push(...routes);
        console.log(`Generated ${routes.length} routes for ${metroStates[i].name} ↔ ${metroStates[j].name}`);
      }
    }
    
    // Generate some additional important connections
    const importantPairs = [
      ['Kerala', 'Tamil Nadu'],
      ['Punjab', 'Delhi'],
      ['Rajasthan', 'Gujarat'],
      ['Madhya Pradesh', 'Maharashtra'],
      ['Odisha', 'West Bengal']
    ];
    
    console.log('Generating important connections...');
    importantPairs.forEach(([stateAName, stateBName]) => {
      const stateA = statesData.find(s => s.name === stateAName);
      const stateB = statesData.find(s => s.name === stateBName);
      if (stateA && stateB) {
        const routes = generateRoutesForStatePair(stateA, stateB);
        allRoutes.push(...routes);
        console.log(`Generated ${routes.length} routes for ${stateAName} ↔ ${stateBName}`);
      }
    });
    
    console.log(`Total routes generated: ${allRoutes.length}`);
    
    // Insert routes in smaller batches
    const batchSize = 50;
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
    
    // Create availability for next 15 days (reduced from 30)
    const today = new Date();
    const availabilityData = [];
    
    console.log('Creating availability data for 15 days...');
    
    for (let i = 0; i < 15; i++) {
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
      
      if (i % 3 === 0) {
        console.log(`Created availability for day ${i + 1}/15`);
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
    
    // State coverage
    const statesCovered = new Set();
    insertedRoutes.forEach(route => {
      statesData.forEach(state => {
        if (state.cities.some(city => city.name === route.from)) {
          statesCovered.add(state.name);
        }
      });
    });
    
    console.log(`\n=== COVERAGE ===`);
    console.log(`States covered: ${statesCovered.size}/${statesData.length}`);
    console.log(`Cities covered: ${new Set(insertedRoutes.map(r => r.from)).size}`);
    
    // Karnataka connectivity check
    const karnatakaCities = statesData.find(s => s.name === 'Karnataka').cities;
    const karnatakaConnections = new Set();
    
    karnatakaCities.forEach(kCity => {
      insertedRoutes.forEach(route => {
        if (route.from === kCity.name) {
          karnatakaConnections.add(route.to);
        }
      });
    });
    
    console.log(`\n=== KARNATAKA CONNECTIVITY ===`);
    console.log(`Karnataka cities: ${karnatakaCities.length}`);
    console.log(`Connected cities: ${karnatakaConnections.size}`);
    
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
    
    console.log('\n✅ Optimized India routes seeded successfully!');
    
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
      seedOptimizedIndiaRoutes();
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
}

module.exports = seedOptimizedIndiaRoutes;
