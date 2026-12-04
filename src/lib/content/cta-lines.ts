// One closing line per detail page, written for that page's journey.
import { kingdomLocationCtaLines } from "@/lib/content/locations-kingdom";
import { kingdomAirportCtaLines } from "@/lib/content/airports-kingdom";
import { kingdomRouteCtaLines } from "@/lib/content/routes-kingdom";
import { gccRouteCtaLines } from "@/lib/content/routes-gcc";
import { gccServiceCtaLine } from "@/lib/content/services-gcc";

export const ctaLines: Record<string, string> = {
  ...kingdomLocationCtaLines,
  ...kingdomAirportCtaLines,
  ...kingdomRouteCtaLines,
  ...gccRouteCtaLines,
  "services/gcc-cross-border-transfers": gccServiceCtaLine,
  // Routes
  "routes/jeddah-airport-to-makkah":
    "Landing in Jeddah for Umrah? Send your flight number, group size and Makkah hotel and we will confirm the car and price.",
  "routes/makkah-to-jeddah-airport":
    "Tell us your flight time and hotel checkout and we will suggest a pickup time that leaves you room at the airport.",
  "routes/jeddah-airport-to-madinah":
    "Send your flight number and Madinah hotel and we will confirm a vehicle for the long drive after landing.",
  "routes/jeddah-to-makkah":
    "Share where you are in Jeddah and when you want to reach Makkah, and we will work back to a pickup time.",
  "routes/makkah-to-jeddah":
    "Send your Makkah pickup and the Jeddah address or pin, and we will confirm the car and the price.",
  "routes/makkah-to-madinah":
    "Give us your checkout time, group size and Madinah hotel, and we will plan the five-hour drive around your day.",
  "routes/madinah-to-makkah":
    "Tell us if you want the Miqat stop, then send your Madinah pickup and Makkah hotel for a confirmed price.",
  "routes/jeddah-to-madinah":
    "Send your Jeddah pickup, date and group size and we will confirm a vehicle for the four-hour road to Madinah.",
  "routes/madinah-to-jeddah":
    "Tell us whether you are heading to the airport or a Jeddah address, and we will plan your departure from Madinah.",
  "routes/makkah-to-taif":
    "Planning a day in the mountains? Tell us when you want to be back in Makkah and we will arrange the return.",
  "routes/taif-to-makkah":
    "Send your Taif pickup point and your Makkah hotel, and say if you want a stop at the Miqat.",
  "routes/jeddah-to-taif":
    "One way, a day trip or a return? Tell us which, with your Jeddah address and group size, and we will confirm the price.",
  "routes/taif-to-jeddah":
    "Heading back to the coast? Send your Taif pickup and the Jeddah address or airport, and we will plan the descent.",
  "routes/madinah-airport-to-makkah":
    "Send your flight number, bags and Makkah hotel, and tell us if you want to stop at Dhul Hulayfah on the way.",
  "routes/taif-airport-to-makkah":
    "Flying into Taif? Send your flight number and Makkah hotel and we will have a car ready after you land.",

  // Services
  "services/airport-transfers":
    "Send the flight that lands in Saudi Arabia, your hotel and your bags, and we will confirm the pickup.",
  "services/ziyarat-tours":
    "Tell us which city, how long you have and who is coming, and we will suggest a Ziyarat plan for the morning or afternoon.",
  "services/city-taxi":
    "Send your pickup, destination and time for a ride within the city, and we will confirm the car.",
  "services/intercity-transfers":
    "Tell us the two cities, the date and your group, and we will plan the stops and the vehicle for the road between them.",
  "services/private-chauffeur":
    "Describe your day, with the stops and the times that matter, and we will say whether hourly or daily hire suits you.",
  "services/hotel-transfers":
    "Send both hotel names, or your hotel and flight, with your check-in and checkout times, and we will plan the move.",
  "services/business-transportation":
    "Tell us who is arriving, where they need to be and when, and we will confirm vehicles and a contact for the day.",

  // Cities
  "locations/makkah":
    "Staying near the Haram? Send the hotel name and your plans and we will confirm where the car can meet you.",
  "locations/madinah":
    "Send your hotel near the Prophet's Mosque and what you want to do in Madinah, and we will plan the rides.",
  "locations/jeddah":
    "Give us the district or a map pin in Jeddah and where you are going, and we will confirm the car.",
  "locations/taif":
    "Tell us where you are staying in Taif and what you want to see, and we will plan the days with you.",

  // Airports
  "airports/jeddah-airport":
    "Send your flight number, group size and destination from Jeddah Airport and we will confirm the pickup.",
  "airports/madinah-airport":
    "Share your Madinah Airport flight, your hotel and your bags, and we will arrange the pickup.",
  "airports/taif-airport":
    "Send your Taif flight and where you are heading, and we will confirm a car for your arrival.",
};
