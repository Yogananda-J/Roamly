const mongoose = require('mongoose');
const Route = require('./models/Route');
const TripAvailability = require('./models/TripAvailability');
const { v4: uuidv4 } = require('uuid');

// Master data for all 28 Indian states with cities and airport information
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
      { name: "Davanagere", airport: false, code: "DVG" },
      { name: "Ballari", airport: false, code: "BEP" },
      { name: "Bidar", airport: false, code: "BIDR" },
      { name: "Gulbarga", airport: false, code: "GBD" }
    ]
  },
  {
    name: "Andhra Pradesh",
    cities: [
      { name: "Hyderabad", airport: true, code: "HYD" },
      { name: "Visakhapatnam", airport: true, code: "VTZ" },
      { name: "Vijayawada", airport: true, code: "VGA" },
      { name: "Tirupati", airport: true, code: "TIR" },
      { name: "Warangal", airport: false, code: "WGC" },
      { name: "Nellore", airport: false, code: "NLR" }
    ]
  },
  {
    name: "Arunachal Pradesh",
    cities: [
      { name: "Itanagar", airport: true, code: "ITR" },
      { name: "Tawang", airport: false, code: "TAW" },
      { name: "Ziro", airport: false, code: "ZIH" }
    ]
  },
  {
    name: "Assam",
    cities: [
      { name: "Guwahati", airport: true, code: "GAU" },
      { name: "Dibrugarh", airport: true, code: "DIB" },
      { name: "Silchar", airport: true, code: "IXS" },
      { name: "Jorhat", airport: false, code: "JRH" },
      { name: "Tezpur", airport: false, code: "TEZ" }
    ]
  },
  {
    name: "Bihar",
    cities: [
      { name: "Patna", airport: true, code: "PAT" },
      { name: "Gaya", airport: true, code: "GAY" },
      { name: "Bhagalpur", airport: false, code: "BGP" },
      { name: "Muzaffarpur", airport: false, code: "MZA" },
      { name: "Purnia", airport: false, code: "PNU" }
    ]
  },
  {
    name: "Chhattisgarh",
    cities: [
      { name: "Raipur", airport: true, code: "RPR" },
      { name: "Bhilai", airport: false, code: "BQY" },
      { name: "Bilaspur", airport: true, code: "PAB" },
      { name: "Durg", airport: false, code: "DURG" },
      { name: "Korba", airport: false, code: "KRB" }
    ]
  },
  {
    name: "Goa",
    cities: [
      { name: "Panaji", airport: false, code: "GOI" },
      { name: "Margao", airport: false, code: "MZS" },
      { name: "Vasco", airport: true, code: "GOI" }
    ]
  },
  {
    name: "Gujarat",
    cities: [
      { name: "Ahmedabad", airport: true, code: "AMD" },
      { name: "Surat", airport: true, code: "STV" },
      { name: "Vadodara", airport: true, code: "BDQ" },
      { name: "Rajkot", airport: true, code: "RAJ" },
      { name: "Gandhinagar", airport: false, code: "GND" },
      { name: "Jamnagar", airport: false, code: "JGA" }
    ]
  },
  {
    name: "Haryana",
    cities: [
      { name: "Gurugram", airport: false, code: "GUR" },
      { name: "Faridabad", airport: false, code: "FDB" },
      { name: "Panipat", airport: false, code: "PIP" },
      { name: "Ambala", airport: false, code: "ABL" },
      { name: "Karnal", airport: false, code: "KQL" }
    ]
  },
  {
    name: "Himachal Pradesh",
    cities: [
      { name: "Shimla", airport: true, code: "SLV" },
      { name: "Manali", airport: false, code: "KUU" },
      { name: "Dharamshala", airport: true, code: "DHM" },
      { name: "Solan", airport: false, code: "SOL" },
      { name: "Mandi", airport: false, code: "MND" }
    ]
  },
  {
    name: "Jharkhand",
    cities: [
      { name: "Ranchi", airport: true, code: "IXR" },
      { name: "Jamshedpur", airport: false, code: "JSR" },
      { name: "Dhanbad", airport: false, code: "DHN" },
      { name: "Bokaro", airport: false, code: "BKO" },
      { name: "Deoghar", airport: false, code: "DGH" }
    ]
  },
  {
    name: "Kerala",
    cities: [
      { name: "Thiruvananthapuram", airport: true, code: "TRV" },
      { name: "Kochi", airport: true, code: "COK" },
      { name: "Kozhikode", airport: true, code: "CCJ" },
      { name: "Thrissur", airport: false, code: "TCR" },
      { name: "Kollam", airport: false, code: "KLQ" }
    ]
  },
  {
    name: "Madhya Pradesh",
    cities: [
      { name: "Bhopal", airport: true, code: "BHO" },
      { name: "Indore", airport: true, code: "IDR" },
      { name: "Gwalior", airport: true, code: "GWL" },
      { name: "Jabalpur", airport: true, code: "JLR" },
      { name: "Ujjain", airport: false, code: "UJN" }
    ]
  },
  {
    name: "Maharashtra",
    cities: [
      { name: "Mumbai", airport: true, code: "BOM" },
      { name: "Pune", airport: true, code: "PNQ" },
      { name: "Nagpur", airport: true, code: "NAG" },
      { name: "Nashik", airport: true, code: "ISK" },
      { name: "Aurangabad", airport: true, code: "IXU" },
      { name: "Solapur", airport: false, code: "SSE" }
    ]
  },
  {
    name: "Manipur",
    cities: [
      { name: "Imphal", airport: true, code: "IMF" },
      { name: "Churachandpur", airport: false, code: "CCP" },
      { name: "Thoubal", airport: false, code: "TBL" }
    ]
  },
  {
    name: "Meghalaya",
    cities: [
      { name: "Shillong", airport: true, code: "SHL" },
      { name: "Tura", airport: false, code: "TUR" },
      { name: "Nongstoin", airport: false, code: "NST" }
    ]
  },
  {
    name: "Mizoram",
    cities: [
      { name: "Aizawl", airport: true, code: "AJL" },
      { name: "Lunglei", airport: false, code: "LGL" },
      { name: "Champhai", airport: false, code: "CMP" }
    ]
  },
  {
    name: "Nagaland",
    cities: [
      { name: "Kohima", airport: true, code: "KOH" },
      { name: "Dimapur", airport: true, code: "DMU" },
      { name: "Mokokchung", airport: false, code: "MKG" }
    ]
  },
  {
    name: "Odisha",
    cities: [
      { name: "Bhubaneswar", airport: true, code: "BBI" },
      { name: "Cuttack", airport: false, code: "CTK" },
      { name: "Rourkela", airport: false, code: "RRK" },
      { name: "Puri", airport: false, code: "PURI" },
      { name: "Sambalpur", airport: false, code: "SMB" }
    ]
  },
  {
    name: "Punjab",
    cities: [
      { name: "Chandigarh", airport: true, code: "IXC" },
      { name: "Amritsar", airport: true, code: "ATQ" },
      { name: "Ludhiana", airport: false, code: "LUH" },
      { name: "Jalandhar", airport: false, code: "JLD" },
      { name: "Patiala", airport: false, code: "PTL" }
    ]
  },
  {
    name: "Rajasthan",
    cities: [
      { name: "Jaipur", airport: true, code: "JAI" },
      { name: "Udaipur", airport: true, code: "UDR" },
      { name: "Jodhpur", airport: true, code: "JDH" },
      { name: "Kota", airport: false, code: "KTU" },
      { name: "Ajmer", airport: false, code: "AJP" },
      { name: "Bikaner", airport: false, code: "BKN" }
    ]
  },
  {
    name: "Sikkim",
    cities: [
      { name: "Gangtok", airport: true, code: "GPK" },
      { name: "Namchi", airport: false, code: "NCH" },
      { name: "Geyzing", airport: false, code: "GYZ" }
    ]
  },
  {
    name: "Tamil Nadu",
    cities: [
      { name: "Chennai", airport: true, code: "MAA" },
      { name: "Coimbatore", airport: true, code: "CJB" },
      { name: "Madurai", airport: true, code: "IXM" },
      { name: "Tiruchirappalli", airport: true, code: "TRZ" },
      { name: "Salem", airport: false, code: "SXV" },
      { name: "Tirunelveli", airport: false, code: "TEN" }
    ]
  },
  {
    name: "Telangana",
    cities: [
      { name: "Hyderabad", airport: true, code: "HYD" },
      { name: "Warangal", airport: false, code: "WGC" },
      { name: "Nizamabad", airport: false, code: "NZB" },
      { name: "Karimnagar", airport: false, code: "KAR" },
      { name: "Khammam", airport: false, code: "KMM" }
    ]
  },
  {
    name: "Tripura",
    cities: [
      { name: "Agartala", airport: true, code: "IXA" },
      { name: "Udaipur", airport: false, code: "UDR" },
      { name: "Dharmanagar", airport: false, code: "DMR" }
    ]
  },
  {
    name: "Uttar Pradesh",
    cities: [
      { name: "Lucknow", airport: true, code: "LKO" },
      { name: "Kanpur", airport: false, code: "KNU" },
      { name: "Agra", airport: true, code: "AGR" },
      { name: "Varanasi", airport: true, code: "VNS" },
      { name: "Allahabad", airport: false, code: "IXD" },
      { name: "Ghaziabad", airport: false, code: "GZB" },
      { name: "Noida", airport: false, code: "NOD" }
    ]
  },
  {
    name: "Uttarakhand",
    cities: [
      { name: "Dehradun", airport: true, code: "DED" },
      { name: "Haridwar", airport: false, code: "HDW" },
      { name: "Rishikesh", airport: false, code: "RSK" },
      { name: "Nainital", airport: false, code: "NTR" },
      { name: "Haldwani", airport: false, code: "HDW" }
    ]
  },
  {
    name: "West Bengal",
    cities: [
      { name: "Kolkata", airport: true, code: "CCU" },
      { name: "Siliguri", airport: true, code: "IXB" },
      { name: "Durgapur", airport: false, code: "RDP" },
      { name: "Asansol", airport: false, code: "ASN" },
      { name: "Howrah", airport: false, code: "HWH" }
    ]
  },
  // Union Territories
  {
    name: "Delhi",
    cities: [
      { name: "Delhi", airport: true, code: "DEL" },
      { name: "New Delhi", airport: true, code: "DEL" }
    ]
  },
  {
    name: "Jammu & Kashmir",
    cities: [
      { name: "Srinagar", airport: true, code: "SXR" },
      { name: "Jammu", airport: true, code: "IXJ" },
      { name: "Leh", airport: true, code: "IXL" }
    ]
  },
  {
    name: "Ladakh",
    cities: [
      { name: "Leh", airport: true, code: "IXL" },
      { name: "Kargil", airport: false, code: "KGI" }
    ]
  },
  {
    name: "Andaman & Nicobar",
    cities: [
      { name: "Port Blair", airport: true, code: "IXZ" }
    ]
  },
  {
    name: "Chandigarh",
    cities: [
      { name: "Chandigarh", airport: true, code: "IXC" }
    ]
  },
  {
    name: "Dadra & Nagar Haveli",
    cities: [
      { name: "Silvassa", airport: false, code: "SVA" }
    ]
  },
  {
    name: "Daman & Diu",
    cities: [
      { name: "Daman", airport: false, code: "NMB" },
      { name: "Diu", airport: true, code: "DIU" }
    ]
  },
  {
    name: "Lakshadweep",
    cities: [
      { name: "Kavaratti", airport: true, code: "KVP" }
    ]
  },
  {
    name: "Puducherry",
    cities: [
      { name: "Puducherry", airport: false, code: "PNY" }
    ]
  }
];

// Helper functions
function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function calculateDuration(from, to, type) {
  // Simple distance-based duration calculation
  const distance = Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) + 50;
  
  if (type === 'flight') {
    const hours = Math.max(1, Math.floor(distance / 100));
    const minutes = distance % 60;
    return `${hours}h ${minutes}m`;
  } else if (type === 'train') {
    const hours = Math.max(2, Math.floor(distance / 30));
    const minutes = (distance % 30) * 2;
    return `${hours}h ${minutes}m`;
  } else {
    const hours = Math.max(3, Math.floor(distance / 20));
    const minutes = (distance % 20) * 3;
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
    train: ['06:30', '09:15', '14:00', '17:30', '20:45', '23:00'],
    bus: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '00:00']
  };
  
  return times[type] || times.bus;
}

function createRoute(fromCity, toCity, fromState, toState, type, departureTime) {
  const duration = calculateDuration(fromCity.name, toCity.name, type);
  const arrivalTime = calculateArrivalTime(departureTime, duration);
  const distance = Math.abs(fromCity.name.charCodeAt(0) - toCity.name.charCodeAt(0)) + 50;
  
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

function generateAllRoutes() {
  const routes = [];
  const routeKeys = new Set(); // To avoid duplicates
  
  console.log('Generating routes for all Indian states...');
  
  statesData.forEach(stateA => {
    stateA.cities.forEach(cityA => {
      
      statesData.forEach(stateB => {
        stateB.cities.forEach(cityB => {
          
          if (cityA.name !== cityB.name) {
            const routeKey = `${cityA.name}-${cityB.name}`;
            
            if (!routeKeys.has(routeKey)) {
              routeKeys.add(routeKey);
              
              // Generate departure times for each transport type
              const busDepartures = getDepartureTimes('bus');
              const trainDepartures = getDepartureTimes('train');
              const flightDepartures = getDepartureTimes('flight');
              
              // 🚌 Bus routes (all cities)
              busDepartures.forEach(departure => {
                routes.push(createRoute(cityA, cityB, stateA.name, stateB.name, 'bus', departure));
              });
              
              // 🚆 Train routes (all cities)
              trainDepartures.forEach(departure => {
                routes.push(createRoute(cityA, cityB, stateA.name, stateB.name, 'train', departure));
              });
              
              // ✈️ Flight routes (only if both have airports)
              if (cityA.airport && cityB.airport) {
                flightDepartures.forEach(departure => {
                  routes.push(createRoute(cityA, cityB, stateA.name, stateB.name, 'flight', departure));
                });
              }
            }
          }
        });
      });
    });
  });
  
  return routes;
}

async function seedAllIndiaRoutes() {
  try {
    console.log('Starting comprehensive India routes seeding...');
    
    // Clear existing routes
    await Route.deleteMany({});
    await TripAvailability.deleteMany({});
    console.log('Cleared existing routes and availability data');
    
    // Generate all routes
    const allRoutes = generateAllRoutes();
    console.log(`Generated ${allRoutes.length} total routes`);
    
    // Insert routes in batches to avoid memory issues
    const batchSize = 100;
    const insertedRoutes = [];
    
    for (let i = 0; i < allRoutes.length; i += batchSize) {
      const batch = allRoutes.slice(i, i + batchSize);
      const inserted = await Route.insertMany(batch);
      insertedRoutes.push(...inserted);
      console.log(`Inserted batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(allRoutes.length/batchSize)}`);
    }
    
    console.log(`Successfully inserted ${insertedRoutes.length} routes`);
    
    // Create availability for next 30 days
    const today = new Date();
    const availabilityData = [];
    
    console.log('Creating availability data for 30 days...');
    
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
      
      if (i % 5 === 0) {
        console.log(`Created availability for day ${i + 1}/30`);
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
    
    console.log('\n✅ All India routes seeded successfully!');
    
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
      seedAllIndiaRoutes();
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
}

module.exports = seedAllIndiaRoutes;
