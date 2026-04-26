const locations = [
  // Karnataka Cities
  {
    name: "Bengaluru",
    code: "BLR",
    type: "airport",
    state: "Karnataka",
    country: "India",
    fullName: "Bengaluru (BLR) - India"
  },
  {
    name: "Mysuru",
    code: "MYQ",
    type: "airport",
    state: "Karnataka",
    country: "India",
    fullName: "Mysuru (MYQ) - India"
  },
  {
    name: "Mangaluru",
    code: "IXE",
    type: "airport",
    state: "Karnataka",
    country: "India",
    fullName: "Mangaluru (IXE) - India"
  },
  {
    name: "Hubli",
    code: "HBX",
    type: "airport",
    state: "Karnataka",
    country: "India",
    fullName: "Hubli (HBX) - India"
  },
  {
    name: "Belagavi",
    code: "IXG",
    type: "airport",
    state: "Karnataka",
    country: "India",
    fullName: "Belagavi (IXG) - India"
  },
  {
    name: "Shivamogga",
    code: "SQK",
    type: "airport",
    state: "Karnataka",
    country: "India",
    fullName: "Shivamogga (SQK) - India"
  },
  {
    name: "Davanagere",
    code: "DVG",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Davanagere (DVG) - India"
  },
  {
    name: "Ballari",
    code: "BEP",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Ballari (BEP) - India"
  },
  {
    name: "Bidar",
    code: "BIDR",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Bidar (BIDR) - India"
  },
  {
    name: "Gulbarga",
    code: "GBD",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Gulbarga (GBD) - India"
  },
  // Additional Karnataka cities
  {
    name: "Chitradurga",
    code: "CDG",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Chitradurga (CDG) - India"
  },
  {
    name: "Chikballapur",
    code: "CHB",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Chikballapur (CHB) - India"
  },
  {
    name: "Kolar",
    code: "KLR",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Kolar (KLR) - India"
  },
  {
    name: "Tumakuru",
    code: "TKR",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Tumakuru (TKR) - India"
  },
  {
    name: "Mandya",
    code: "MDY",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Mandya (MDY) - India"
  },
  {
    name: "Hassan",
    code: "HSN",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Hassan (HSN) - India"
  },
  {
    name: "Chikmagalur",
    code: "CMG",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Chikmagalur (CMG) - India"
  },
  {
    name: "Dakshina Kannada",
    code: "DKA",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Dakshina Kannada (DKA) - India"
  },
  {
    name: "Udupi",
    code: "UDI",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Udupi (UDI) - India"
  },
  {
    name: "Uttara Kannada",
    code: "UKA",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Uttara Kannada (UKA) - India"
  },
  {
    name: "Gadag",
    code: "GDG",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Gadag (GDG) - India"
  },
  {
    name: "Koppal",
    code: "KPL",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Koppal (KPL) - India"
  },
  {
    name: "Raichur",
    code: "RCR",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Raichur (RCR) - India"
  },
  {
    name: "Yadgir",
    code: "YDR",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Yadgir (YDR) - India"
  },
  {
    name: "Vijayanagara",
    code: "VNG",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Vijayanagara (VNG) - India"
  },
  {
    name: "Kodagu",
    code: "KDG",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Kodagu (KDG) - India"
  },
  {
    name: "Chamarajanagar",
    code: "CGR",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Chamarajanagar (CGR) - India"
  },
  {
    name: "Ramanagara",
    code: "RNG",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Ramanagara (RNG) - India"
  },
  {
    name: "Bagalkot",
    code: "BKT",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Bagalkot (BKT) - India"
  },
  {
    name: "Bijapur",
    code: "BJP",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Bijapur (BJP) - India"
  },
  {
    name: "Haveri",
    code: "HVR",
    type: "city",
    state: "Karnataka",
    country: "India",
    fullName: "Haveri (HVR) - India"
  },

  // Major Indian Cities
  {
    name: "Delhi",
    code: "DEL",
    type: "airport",
    state: "Delhi",
    country: "India",
    fullName: "Delhi (DEL) - India"
  },
  {
    name: "Mumbai",
    code: "BOM",
    type: "airport",
    state: "Maharashtra",
    country: "India",
    fullName: "Mumbai (BOM) - India"
  },
  {
    name: "Chennai",
    code: "MAA",
    type: "airport",
    state: "Tamil Nadu",
    country: "India",
    fullName: "Chennai (MAA) - India"
  },
  {
    name: "Hyderabad",
    code: "HYD",
    type: "airport",
    state: "Telangana",
    country: "India",
    fullName: "Hyderabad (HYD) - India"
  },
  {
    name: "Kolkata",
    code: "CCU",
    type: "airport",
    state: "West Bengal",
    country: "India",
    fullName: "Kolkata (CCU) - India"
  },
  {
    name: "Pune",
    code: "PNQ",
    type: "airport",
    state: "Maharashtra",
    country: "India",
    fullName: "Pune (PNQ) - India"
  },
  {
    name: "Agra",
    code: "AGR",
    type: "airport",
    state: "Uttar Pradesh",
    country: "India",
    fullName: "Agra (AGR) - India"
  },
  {
    name: "Visakhapatnam",
    code: "VTZ",
    type: "airport",
    state: "Andhra Pradesh",
    country: "India",
    fullName: "Visakhapatnam (VTZ) - India"
  },
  {
    name: "Ahmedabad",
    code: "AMD",
    type: "airport",
    state: "Gujarat",
    country: "India",
    fullName: "Ahmedabad (AMD) - India"
  },
  {
    name: "Jaipur",
    code: "JAI",
    type: "airport",
    state: "Rajasthan",
    country: "India",
    fullName: "Jaipur (JAI) - India"
  },
  {
    name: "Lucknow",
    code: "LKO",
    type: "airport",
    state: "Uttar Pradesh",
    country: "India",
    fullName: "Lucknow (LKO) - India"
  },
  {
    name: "Goa",
    code: "GOI",
    type: "airport",
    state: "Goa",
    country: "India",
    fullName: "Goa (GOI) - India"
  },
  {
    name: "Hyderabad",
    code: "HYD",
    type: "airport",
    state: "Telangana",
    country: "India",
    fullName: "Hyderabad (HYD) - India"
  },
  {
    name: "Nagpur",
    code: "NAG",
    type: "airport",
    state: "Maharashtra",
    country: "India",
    fullName: "Nagpur (NAG) - India"
  },
  {
    name: "Surat",
    code: "STV",
    type: "airport",
    state: "Gujarat",
    country: "India",
    fullName: "Surat (STV) - India"
  },
  {
    name: "Vadodara",
    code: "BDQ",
    type: "airport",
    state: "Gujarat",
    country: "India",
    fullName: "Vadodara (BDQ) - India"
  },
  {
    name: "Udaipur",
    code: "UDR",
    type: "airport",
    state: "Rajasthan",
    country: "India",
    fullName: "Udaipur (UDR) - India"
  },
  {
    name: "Jodhpur",
    code: "JDH",
    type: "airport",
    state: "Rajasthan",
    country: "India",
    fullName: "Jodhpur (JDH) - India"
  },
  {
    name: "Kanpur",
    code: "KNU",
    type: "city",
    state: "Uttar Pradesh",
    country: "India",
    fullName: "Kanpur (KNU) - India"
  },
  {
    name: "Varanasi",
    code: "VNS",
    type: "airport",
    state: "Uttar Pradesh",
    country: "India",
    fullName: "Varanasi (VNS) - India"
  },
  {
    name: "Chandigarh",
    code: "IXC",
    type: "airport",
    state: "Punjab",
    country: "India",
    fullName: "Chandigarh (IXC) - India"
  },
  {
    name: "Amritsar",
    code: "ATQ",
    type: "airport",
    state: "Punjab",
    country: "India",
    fullName: "Amritsar (ATQ) - India"
  },
  {
    name: "Bhopal",
    code: "BHO",
    type: "airport",
    state: "Madhya Pradesh",
    country: "India",
    fullName: "Bhopal (BHO) - India"
  },
  {
    name: "Indore",
    code: "IDR",
    type: "airport",
    state: "Madhya Pradesh",
    country: "India",
    fullName: "Indore (IDR) - India"
  },
  {
    name: "Kozhikode",
    code: "CCJ",
    type: "airport",
    state: "Kerala",
    country: "India",
    fullName: "Kozhikode (CCJ) - India"
  },
  {
    name: "Madurai",
    code: "IXM",
    type: "airport",
    state: "Tamil Nadu",
    country: "India",
    fullName: "Madurai (IXM) - India"
  },
  {
    name: "Tiruchirappalli",
    code: "TRZ",
    type: "airport",
    state: "Tamil Nadu",
    country: "India",
    fullName: "Tiruchirappalli (TRZ) - India"
  },
  {
    name: "Guwahati",
    code: "GAU",
    type: "airport",
    state: "Assam",
    country: "India",
    fullName: "Guwahati (GAU) - India"
  },
  {
    name: "Bhubaneswar",
    code: "BBI",
    type: "airport",
    state: "Odisha",
    country: "India",
    fullName: "Bhubaneswar (BBI) - India"
  },
  {
    name: "Ranchi",
    code: "IXR",
    type: "airport",
    state: "Jharkhand",
    country: "India",
    fullName: "Ranchi (IXR) - India"
  },
  {
    name: "Patna",
    code: "PAT",
    type: "airport",
    state: "Bihar",
    country: "India",
    fullName: "Patna (PAT) - India"
  },
  {
    name: "Raipur",
    code: "RPR",
    type: "airport",
    state: "Chhattisgarh",
    country: "India",
    fullName: "Raipur (RPR) - India"
  },
  {
    name: "Dehradun",
    code: "DED",
    type: "airport",
    state: "Uttarakhand",
    country: "India",
    fullName: "Dehradun (DED) - India"
  },
  {
    name: "Srinagar",
    code: "SXR",
    type: "airport",
    state: "Jammu & Kashmir",
    country: "India",
    fullName: "Srinagar (SXR) - India"
  },
  {
    name: "Jammu",
    code: "IXJ",
    type: "airport",
    state: "Jammu & Kashmir",
    country: "India",
    fullName: "Jammu (IXJ) - India"
  },
  {
    name: "Leh",
    code: "IXL",
    type: "airport",
    state: "Ladakh",
    country: "India",
    fullName: "Leh (IXL) - India"
  },
  {
    name: "Imphal",
    code: "IMF",
    type: "airport",
    state: "Manipur",
    country: "India",
    fullName: "Imphal (IMF) - India"
  },
  {
    name: "Shillong",
    code: "SHL",
    type: "airport",
    state: "Meghalaya",
    country: "India",
    fullName: "Shillong (SHL) - India"
  },
  {
    name: "Aizawl",
    code: "AJL",
    type: "airport",
    state: "Mizoram",
    country: "India",
    fullName: "Aizawl (AJL) - India"
  },
  {
    name: "Kohima",
    code: "KOH",
    type: "airport",
    state: "Nagaland",
    country: "India",
    fullName: "Kohima (KOH) - India"
  },
  {
    name: "Agartala",
    code: "IXA",
    type: "airport",
    state: "Tripura",
    country: "India",
    fullName: "Agartala (IXA) - India"
  },
  {
    name: "Gangtok",
    code: "GPK",
    type: "airport",
    state: "Sikkim",
    country: "India",
    fullName: "Gangtok (GPK) - India"
  },
  {
    name: "Itanagar",
    code: "ITR",
    type: "airport",
    state: "Arunachal Pradesh",
    country: "India",
    fullName: "Itanagar (ITR) - India"
  },
  {
    name: "Port Blair",
    code: "IXZ",
    type: "airport",
    state: "Andaman & Nicobar",
    country: "India",
    fullName: "Port Blair (IXZ) - India"
  },
  {
    name: "Kochi",
    code: "COK",
    type: "airport",
    state: "Kerala",
    country: "India",
    fullName: "Kochi (COK) - India"
  },
  {
    name: "Thiruvananthapuram",
    code: "TRV",
    type: "airport",
    state: "Kerala",
    country: "India",
    fullName: "Thiruvananthapuram (TRV) - India"
  },
  {
    name: "Coimbatore",
    code: "CJB",
    type: "airport",
    state: "Tamil Nadu",
    country: "India",
    fullName: "Coimbatore (CJB) - India"
  },
  {
    name: "Visakhapatnam",
    code: "VTZ",
    type: "airport",
    state: "Andhra Pradesh",
    country: "India",
    fullName: "Visakhapatnam (VTZ) - India"
  },
  {
    name: "Indore",
    code: "IDR",
    type: "airport",
    state: "Madhya Pradesh",
    country: "India",
    fullName: "Indore (IDR) - India"
  },
  {
    name: "Bhopal",
    code: "BHO",
    type: "airport",
    state: "Madhya Pradesh",
    country: "India",
    fullName: "Bhopal (BHO) - India"
  },
  {
    name: "Nagpur",
    code: "NAG",
    type: "airport",
    state: "Maharashtra",
    country: "India",
    fullName: "Nagpur (NAG) - India"
  },
  {
    name: "Guwahati",
    code: "GAU",
    type: "airport",
    state: "Assam",
    country: "India",
    fullName: "Guwahati (GAU) - India"
  },

  // International Destinations
  {
    name: "Dubai",
    code: "DXB",
    type: "airport",
    state: "Dubai",
    country: "United Arab Emirates",
    fullName: "Dubai (DXB) - UAE"
  },
  {
    name: "London",
    code: "LHR",
    type: "airport",
    state: "England",
    country: "United Kingdom",
    fullName: "London (LHR) - UK"
  },
  {
    name: "Singapore",
    code: "SIN",
    type: "airport",
    state: "Singapore",
    country: "Singapore",
    fullName: "Singapore (SIN) - Singapore"
  },
  {
    name: "New York",
    code: "JFK",
    type: "airport",
    state: "New York",
    country: "United States",
    fullName: "New York (JFK) - USA"
  },
  {
    name: "Los Angeles",
    code: "LAX",
    type: "airport",
    state: "California",
    country: "United States",
    fullName: "Los Angeles (LAX) - USA"
  },
  {
    name: "San Francisco",
    code: "SFO",
    type: "airport",
    state: "California",
    country: "United States",
    fullName: "San Francisco (SFO) - USA"
  },
  {
    name: "Toronto",
    code: "YYZ",
    type: "airport",
    state: "Ontario",
    country: "Canada",
    fullName: "Toronto (YYZ) - Canada"
  },
  {
    name: "Sydney",
    code: "SYD",
    type: "airport",
    state: "New South Wales",
    country: "Australia",
    fullName: "Sydney (SYD) - Australia"
  },
  {
    name: "Melbourne",
    code: "MEL",
    type: "airport",
    state: "Victoria",
    country: "Australia",
    fullName: "Melbourne (MEL) - Australia"
  },
  {
    name: "Tokyo",
    code: "NRT",
    type: "airport",
    state: "Tokyo",
    country: "Japan",
    fullName: "Tokyo (NRT) - Japan"
  },
  {
    name: "Bangkok",
    code: "BKK",
    type: "airport",
    state: "Bangkok",
    country: "Thailand",
    fullName: "Bangkok (BKK) - Thailand"
  },
  {
    name: "Kuala Lumpur",
    code: "KUL",
    type: "airport",
    state: "Kuala Lumpur",
    country: "Malaysia",
    fullName: "Kuala Lumpur (KUL) - Malaysia"
  },
  {
    name: "Hong Kong",
    code: "HKG",
    type: "airport",
    state: "Hong Kong",
    country: "Hong Kong",
    fullName: "Hong Kong (HKG) - Hong Kong"
  },
  {
    name: "Seoul",
    code: "ICN",
    type: "airport",
    state: "Seoul",
    country: "South Korea",
    fullName: "Seoul (ICN) - South Korea"
  },
  {
    name: "Paris",
    code: "CDG",
    type: "airport",
    state: "Île-de-France",
    country: "France",
    fullName: "Paris (CDG) - France"
  },
  {
    name: "Amsterdam",
    code: "AMS",
    type: "airport",
    state: "North Holland",
    country: "Netherlands",
    fullName: "Amsterdam (AMS) - Netherlands"
  },
  {
    name: "Frankfurt",
    code: "FRA",
    type: "airport",
    state: "Hesse",
    country: "Germany",
    fullName: "Frankfurt (FRA) - Germany"
  },
  {
    name: "Zurich",
    code: "ZRH",
    type: "airport",
    state: "Zurich",
    country: "Switzerland",
    fullName: "Zurich (ZRH) - Switzerland"
  }
];

export default locations;
