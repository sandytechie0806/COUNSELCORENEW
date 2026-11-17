/**
 * CounselCore - Location Data (Country, State & City Cascading Dataset)
 * Supports all 28 States & 8 Union Territories of India, major corporate/legal hub cities,
 * and international jurisdictions.
 */

export const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Singapore",
  "Canada",
  "Australia",
  "Germany",
];

export const STATES_BY_COUNTRY: Record<string, string[]> = {
  India: [
    // 28 States
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    // 8 Union Territories
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi (NCT)",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ],
  "United States": [
    "California",
    "New York",
    "Texas",
    "Florida",
    "Washington",
    "Illinois",
    "Massachusetts",
    "New Jersey",
    "Georgia",
    "Virginia",
  ],
  "United Kingdom": [
    "England",
    "Scotland",
    "Wales",
    "Northern Ireland",
  ],
  "United Arab Emirates": [
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "Ajman",
    "Ras Al Khaimah",
    "Fujairah",
    "Umm Al Quwain",
  ],
  Singapore: [
    "Central Region",
    "East Region",
    "North Region",
    "North-East Region",
    "West Region",
  ],
  Canada: [
    "Ontario",
    "British Columbia",
    "Quebec",
    "Alberta",
  ],
  Australia: [
    "New South Wales",
    "Victoria",
    "Queensland",
    "Western Australia",
  ],
  Germany: [
    "Bavaria",
    "Berlin",
    "Hesse",
    "North Rhine-Westphalia",
  ],
};

export const CITIES_BY_STATE: Record<string, string[]> = {
  // Tamil Nadu
  "Tamil Nadu": [
    "Chennai",
    "Coimbatore",
    "Madurai",
    "Tiruchirappalli",
    "Salem",
    "Tiruppur",
    "Erode",
    "Vellore",
    "Tirunelveli",
    "Thoothukudi",
    "Dindigul",
    "Thanjavur",
    "Ranipet",
    "Sivaganga",
    "Kanchipuram",
    "Karur",
    "Nagercoil",
    "Cuddalore",
    "Kumbakonam",
    "Hosur",
    "Pollachi",
    "Ooty (Udhagamandalam)",
    "Pudukkottai",
    "Namakkal",
    "Virudhunagar",
    "Theni",
    "Nagapattinam",
    "Tiruvannamalai",
  ],

  // Maharashtra
  Maharashtra: [
    "Mumbai",
    "Pune",
    "Nagpur",
    "Thane",
    "Nashik",
    "Chhatrapati Sambhajinagar (Aurangabad)",
    "Navi Mumbai",
    "Solapur",
    "Kolhapur",
    "Amravati",
    "Nanded",
    "Jalgaon",
    "Akola",
    "Latur",
    "Dhule",
    "Ahmednagar",
    "Chandrapur",
    "Sangli",
    "Satara",
    "Kalyan-Dombivli",
    "Vasai-Virar",
  ],

  // Karnataka
  Karnataka: [
    "Bengaluru",
    "Mysuru",
    "Mangaluru",
    "Hubballi-Dharwad",
    "Belagavi",
    "Kalaburagi",
    "Davanagere",
    "Ballari",
    "Vijayapura",
    "Shivamogga",
    "Tumakuru",
    "Udupi",
    "Bidar",
    "Hospet",
    "Gadag",
    "Hassan",
    "Mandya",
    "Chikkamagaluru",
  ],

  // Delhi (NCT)
  "Delhi (NCT)": [
    "New Delhi",
    "Central Delhi",
    "South Delhi",
    "North Delhi",
    "East Delhi",
    "West Delhi",
    "South West Delhi",
    "North West Delhi",
    "Dwarka",
    "Connaught Place",
    "Saket",
    "Rohini",
    "Vasant Kunj",
    "Lajpat Nagar",
    "Chanakyapuri",
  ],

  // Telangana
  Telangana: [
    "Hyderabad",
    "Secunderabad",
    "Warangal",
    "Nizamabad",
    "Karimnagar",
    "Khammam",
    "Ramagundam",
    "Mahbubnagar",
    "Nalgonda",
    "Adilabad",
    "Suryapet",
    "Miryalaguda",
    "Siddipet",
  ],

  // Uttar Pradesh
  "Uttar Pradesh": [
    "Lucknow",
    "Noida",
    "Greater Noida",
    "Kanpur",
    "Ghaziabad",
    "Agra",
    "Varanasi",
    "Prayagraj",
    "Meerut",
    "Bareilly",
    "Aligarh",
    "Moradabad",
    "Saharanpur",
    "Gorakhpur",
    "Jhansi",
    "Muzaffarnagar",
    "Mathura",
    "Ayodhya",
    "Firozabad",
  ],

  // Gujarat
  Gujarat: [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Bhavnagar",
    "Jamnagar",
    "Gandhinagar",
    "Junagadh",
    "Anand",
    "Navsari",
    "Morbi",
    "Bharuch",
    "Vapi",
    "Porbandar",
    "Mehsana",
    "Bhuj",
  ],

  // West Bengal
  "West Bengal": [
    "Kolkata",
    "Howrah",
    "Durgapur",
    "Asansol",
    "Siliguri",
    "Bardhaman",
    "Malda",
    "Kharagpur",
    "Haldia",
    "Baharampur",
    "Habra",
    "Kalyani",
  ],

  // Kerala
  Kerala: [
    "Kochi",
    "Thiruvananthapuram",
    "Kozhikode",
    "Thrissur",
    "Kollam",
    "Palakkad",
    "Alappuzha",
    "Kannur",
    "Kottayam",
    "Malappuram",
    "Kasaragod",
    "Pathanamthitta",
    "Wayanad",
    "Idukki",
    "Thalassery",
  ],

  // Rajasthan
  Rajasthan: [
    "Jaipur",
    "Jodhpur",
    "Kota",
    "Bikaner",
    "Ajmer",
    "Udaipur",
    "Bhilwara",
    "Alwar",
    "Bharatpur",
    "Sikar",
    "Pali",
    "Sri Ganganagar",
    "Barmer",
    "Chittorgarh",
  ],

  // Punjab
  Punjab: [
    "Ludhiana",
    "Amritsar",
    "Jalandhar",
    "Patiala",
    "Bathinda",
    "Mohali (SAS Nagar)",
    "Hoshiarpur",
    "Batala",
    "Pathankot",
    "Moga",
    "Abohar",
    "Khanna",
    "Phagwara",
  ],

  // Haryana
  Haryana: [
    "Gurugram",
    "Faridabad",
    "Panipat",
    "Ambala",
    "Yamunanagar",
    "Rohtak",
    "Hisar",
    "Karnal",
    "Sonipat",
    "Panchkula",
    "Bhiwani",
    "Sirsa",
    "Bahadurgarh",
    "Rewari",
    "Palwal",
  ],

  // Madhya Pradesh
  "Madhya Pradesh": [
    "Indore",
    "Bhopal",
    "Jabalpur",
    "Gwalior",
    "Ujjain",
    "Sagar",
    "Dewas",
    "Satna",
    "Ratlam",
    "Rewa",
    "Katni",
    "Singrauli",
    "Burhanpur",
    "Khandwa",
  ],

  // Andhra Pradesh
  "Andhra Pradesh": [
    "Visakhapatnam",
    "Vijayawada",
    "Guntur",
    "Nellore",
    "Kurnool",
    "Rajahmundry",
    "Tirupati",
    "Kadapa",
    "Kakinada",
    "Anantapur",
    "Vizianagaram",
    "Eluru",
    "Ongole",
    "Machilipatnam",
  ],

  // Bihar
  Bihar: [
    "Patna",
    "Gaya",
    "Bhagalpur",
    "Muzaffarpur",
    "Purnia",
    "Darbhanga",
    "Bihar Sharif",
    "Arrah",
    "Begusarai",
    "Katihar",
    "Munger",
    "Chhapra",
    "Sasaram",
  ],

  // Odisha
  Odisha: [
    "Bhubaneswar",
    "Cuttack",
    "Rourkela",
    "Berhampur",
    "Sambalpur",
    "Puri",
    "Balasore",
    "Bhadrak",
    "Baripada",
    "Jharsuguda",
    "Jeypore",
  ],

  // Assam
  Assam: [
    "Guwahati",
    "Silchar",
    "Dibrugarh",
    "Jorhat",
    "Nagaon",
    "Tinsukia",
    "Tezpur",
    "Bongaigaon",
    "Karimganj",
    "Sivasagar",
  ],

  // Jharkhand
  Jharkhand: [
    "Ranchi",
    "Jamshedpur",
    "Dhanbad",
    "Bokaro Steel City",
    "Deoghar",
    "Phusro",
    "Hazaribagh",
    "Giridih",
    "Ramgarh",
    "Medininagar (Daltonganj)",
  ],

  // Chhattisgarh
  Chhattisgarh: [
    "Raipur",
    "Bhilai",
    "Bilaspur",
    "Korba",
    "Rajnandgaon",
    "Durg",
    "Jagdalpur",
    "Ambikapur",
    "Raigarh",
  ],

  // Uttarakhand
  Uttarakhand: [
    "Dehradun",
    "Haridwar",
    "Roorkee",
    "Haldwani",
    "Rudrapur",
    "Kashipur",
    "Rishikesh",
    "Nainital",
    "Pithoragarh",
  ],

  // Himachal Pradesh
  "Himachal Pradesh": [
    "Shimla",
    "Dharamshala",
    "Solan",
    "Mandi",
    "Baddi",
    "Nahan",
    "Kullu",
    "Una",
    "Hamirpur",
    "Bilaspur",
  ],

  // Goa
  Goa: [
    "Panaji",
    "Margao",
    "Vasco da Gama",
    "Mapusa",
    "Ponda",
    "Bicholim",
    "Curchorem",
  ],

  // Jammu and Kashmir
  "Jammu and Kashmir": [
    "Srinagar",
    "Jammu",
    "Anantnag",
    "Baramulla",
    "Sopore",
    "Kathua",
    "Udhampur",
  ],

  // Chandigarh
  Chandigarh: [
    "Chandigarh",
  ],

  // Puducherry
  Puducherry: [
    "Puducherry",
    "Karaikal",
    "Mahe",
    "Yanam",
  ],

  // Tripura
  Tripura: [
    "Agartala",
    "Dharmanagar",
    "Udaipur",
    "Kailashahar",
  ],

  // Meghalaya
  Meghalaya: [
    "Shillong",
    "Tura",
    "Jowai",
    "Nongpoh",
  ],

  // Manipur
  Manipur: [
    "Imphal",
    "Thoubal",
    "Bishnupur",
    "Churachandpur",
  ],

  // Nagaland
  Nagaland: [
    "Kohima",
    "Dimapur",
    "Mokokchung",
    "Tuensang",
  ],

  // Mizoram
  Mizoram: [
    "Aizawl",
    "Lunglei",
    "Champhai",
    "Serchhip",
  ],

  // Arunachal Pradesh
  "Arunachal Pradesh": [
    "Itanagar",
    "Naharlagun",
    "Pasighat",
    "Tawang",
    "Ziro",
  ],

  // Sikkim
  Sikkim: [
    "Gangtok",
    "Namchi",
    "Gyalshing",
    "Mangan",
  ],

  // Ladakh
  Ladakh: [
    "Leh",
    "Kargil",
  ],

  // Andaman and Nicobar Islands
  "Andaman and Nicobar Islands": [
    "Port Blair",
  ],

  // Dadra and Nagar Haveli and Daman and Diu
  "Dadra and Nagar Haveli and Daman and Diu": [
    "Daman",
    "Diu",
    "Silvassa",
  ],

  // Lakshadweep
  Lakshadweep: [
    "Kavaratti",
    "Agatti",
    "Andrott",
  ],

  // International States / Cities
  California: ["Los Angeles", "San Francisco", "San Jose", "San Diego", "Sacramento", "Oakland", "Palo Alto", "Irvine"],
  "New York": ["New York City", "Buffalo", "Rochester", "Albany", "Syracuse", "White Plains"],
  Texas: ["Houston", "Austin", "Dallas", "Fort Worth", "San Antonio", "Plano"],
  Florida: ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale"],
  Washington: ["Seattle", "Bellevue", "Redmond", "Tacoma", "Spokane"],
  Illinois: ["Chicago", "Naperville", "Aurora", "Rockford", "Springfield"],
  Massachusetts: ["Boston", "Cambridge", "Worcester", "Springfield"],
  "New Jersey": ["Newark", "Jersey City", "Princeton", "Hoboken", "Paterson"],
  Georgia: ["Atlanta", "Savannah", "Augusta", "Athens"],
  Virginia: ["Richmond", "Arlington", "Alexandria", "Norfolk", "Virginia Beach"],

  England: ["London", "Manchester", "Birmingham", "Leeds", "Liverpool", "Bristol", "Cambridge", "Oxford"],
  Scotland: ["Edinburgh", "Glasgow", "Aberdeen", "Dundee"],
  Wales: ["Cardiff", "Swansea", "Newport"],
  "Northern Ireland": ["Belfast", "Derry"],

  Dubai: ["Dubai City", "DIFC", "Business Bay", "Downtown Dubai", "Deira", "Jumeirah", "Dubai Marina", "Al Barsha"],
  "Abu Dhabi": ["Abu Dhabi City", "Al Ain", "Al Dhafra", "ADGM", "Yas Island", "Saadiyat Island"],
  Sharjah: ["Sharjah City", "Al Majaz", "Khorfakkan"],
  Ajman: ["Ajman City"],
  "Ras Al Khaimah": ["Ras Al Khaimah City"],
  Fujairah: ["Fujairah City"],
  "Umm Al Quwain": ["Umm Al Quwain City"],

  "Central Region": ["Downtown Core", "Marina Bay", "Orchard", "Raffles Place", "Tanjong Pagar"],
  "East Region": ["Changi", "Tampines", "Bedok", "Pasir Ris"],
  "North Region": ["Woodlands", "Yishun", "Sembawang"],
  "North-East Region": ["Ang Mo Kio", "Hougang", "Sengkang", "Punggol"],
  "West Region": ["Jurong East", "Jurong West", "Clementi", "Boon Lay"],

  Ontario: ["Toronto", "Ottawa", "Mississauga", "Brampton", "Hamilton", "Waterloo"],
  "British Columbia": ["Vancouver", "Victoria", "Surrey", "Burnaby", "Richmond"],
  Quebec: ["Montreal", "Quebec City", "Laval", "Gatineau"],
  Alberta: ["Calgary", "Edmonton", "Red Deer"],

  "New South Wales": ["Sydney", "Newcastle", "Wollongong"],
  Victoria: ["Melbourne", "Geelong", "Ballarat"],
  Queensland: ["Brisbane", "Gold Coast", "Cairns"],
  "Western Australia": ["Perth", "Fremantle"],

  Bavaria: ["Munich", "Nuremberg", "Augsburg"],
  Berlin: ["Berlin"],
  Hesse: ["Frankfurt", "Wiesbaden", "Kassel"],
  "North Rhine-Westphalia": ["Cologne", "Dusseldorf", "Dortmund", "Essen"],
};

/**
 * Returns list of states/territories for a country
 */
export function getStatesForCountry(country: string = "India"): string[] {
  return STATES_BY_COUNTRY[country] || [];
}

/**
 * Returns list of cities for a given state
 */
export function getCitiesForState(state: string, country: string = "India"): string[] {
  if (!state) return [];
  return CITIES_BY_STATE[state] || [];
}

/**
 * Checks whether a given city exists in the selected state's verified list
 */
export function isCityInState(city: string, state: string, country: string = "India"): boolean {
  if (!city || !state) return false;
  const list = getCitiesForState(state, country);
  if (list.length === 0) {
    // If state has no hardcoded list, any non-empty string is accepted
    return city.trim().length >= 2;
  }
  return list.some((c) => c.toLowerCase() === city.trim().toLowerCase());
}

/**
 * Formats city, state, country into a unified string: "Coimbatore, Tamil Nadu, India"
 */
export function formatLocationString(city?: string, state?: string, country?: string): string {
  const parts = [city, state, country].map((s) => (s || "").trim()).filter(Boolean);
  return parts.join(", ");
}

/**
 * Parses a combined location string into constituent parts:
 * e.g. "Coimbatore, Tamil Nadu, India" -> { city: "Coimbatore", state: "Tamil Nadu", country: "India" }
 * e.g. "California, United States" -> { city: "", state: "California", country: "United States" }
 */
export function parseLocationString(location: string = ""): {
  country: string;
  state: string;
  city: string;
} {
  const trimmed = (location || "").trim();
  if (!trimmed) {
    return { country: "India", state: "", city: "" };
  }

  const parts = trimmed.split(/[,/]+/).map((p) => p.trim()).filter(Boolean);

  if (parts.length === 1) {
    // Check if it's a known country
    const matchedCountry = COUNTRIES.find((c) => c.toLowerCase() === parts[0].toLowerCase());
    if (matchedCountry) {
      return { country: matchedCountry, state: "", city: "" };
    }
    // Check if it's a known state
    for (const [countryName, states] of Object.entries(STATES_BY_COUNTRY)) {
      const matchedState = states.find((s) => s.toLowerCase() === parts[0].toLowerCase());
      if (matchedState) {
        return { country: countryName, state: matchedState, city: "" };
      }
    }
    // Default to city in India
    return { country: "India", state: "", city: parts[0] };
  }

  if (parts.length === 2) {
    // Check if the 2nd part is a known country (e.g. "California, United States" or "Tamil Nadu, India")
    const matchedCountry = COUNTRIES.find((c) => c.toLowerCase() === parts[1].toLowerCase());
    if (matchedCountry) {
      const statesOfCountry = STATES_BY_COUNTRY[matchedCountry] || [];
      const matchedState = statesOfCountry.find((s) => s.toLowerCase() === parts[0].toLowerCase());
      if (matchedState) {
        // e.g. "California, United States" -> state: "California", city: ""
        return { country: matchedCountry, state: matchedState, city: "" };
      }
      // Or e.g. "Coimbatore, India" -> city: "Coimbatore", state: ""
      return { country: matchedCountry, state: "", city: parts[0] };
    }

    // Check if 2nd part is a known state in India (e.g. "Coimbatore, Tamil Nadu")
    const indiaStates = STATES_BY_COUNTRY["India"] || [];
    const matchedIndiaState = indiaStates.find((s) => s.toLowerCase() === parts[1].toLowerCase());
    if (matchedIndiaState) {
      return { country: "India", state: matchedIndiaState, city: parts[0] };
    }

    return { country: "India", state: parts[1], city: parts[0] };
  }

  // 3 or more parts: e.g. "Coimbatore, Tamil Nadu, India"
  const lastPart = parts[parts.length - 1];
  const secondLastPart = parts[parts.length - 2];
  const matchedCountry = COUNTRIES.find((c) => c.toLowerCase() === lastPart.toLowerCase()) || lastPart;
  const state = secondLastPart;
  const city = parts.slice(0, parts.length - 2).join(", ");

  return { country: matchedCountry, state, city };
}
