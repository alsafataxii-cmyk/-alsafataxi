import type { LocationPage } from "@/lib/content/locations";

// City pages outside the Makkah, Madinah, Jeddah and Taif cluster.
// Distances and times are approximate road figures and are marked as such.
export const kingdomLocationPages: LocationPage[] = [
  {
    slug: "riyadh",
    name: "Riyadh",
    tagline: "Capital City",
    metaTitle: "Riyadh Taxi Service | Airport, City & Intercity Rides",
    metaDescription:
      "Private taxi in Riyadh: King Khalid Airport (RUH) transfers, business rides, Diriyah trips and long-distance travel to Dammam, Qassim, Makkah, Madinah and the GCC.",
    h1: "Riyadh Taxi Service: Airport Transfers, City Rides & Long-Distance Travel",
    heroDescription:
      "Pre-booked private cars in Riyadh for RUH airport transfers, meetings, Diriyah and journeys across Saudi Arabia and into the GCC.",
    intro:
      "Riyadh is a wide city built around the car. The airport sits well north of the centre, business districts such as Olaya and the King Abdullah Financial District are spread out, and rush-hour traffic on the main ring roads can double a journey. A pre-booked private taxi gives you one driver and one agreed time, whether you are going to a meeting, a hotel, or setting off on a long road trip to another region or across the border.",
    facts: [
      { label: "Airport", value: "King Khalid International (RUH)" },
      { label: "Dammam", value: "Roughly 400 km, about 4 hours" },
      { label: "Qassim (Buraidah)", value: "Roughly 330 km, about 3.5 hours" },
      { label: "Makkah", value: "Roughly 870 km, a full day's drive" },
    ],
    sections: [
      {
        heading: "Getting around a spread-out capital",
        paragraphs: [
          "Distances inside Riyadh are long. A trip from the northern districts to the older parts of the city in the south can take as long as an intercity drive elsewhere, and the morning and late-afternoon rush on King Fahd Road and the ring roads is heavy. When you book, give the district and a landmark, not only a building name, and tell us if you have a fixed meeting time so we can leave room for traffic.",
          "We take bookings for single rides, return trips and full days with one driver. For a day of meetings across several districts, a driver who waits is often simpler than booking each leg separately. See [private chauffeur service](/services/private-chauffeur).",
        ],
        cta: true,
      },
      {
        heading: "Diriyah and day trips out of the city",
        paragraphs: [
          "Diriyah, on the north-western edge of Riyadh, is home to the At-Turaif district, the historic seat of the first Saudi state and a UNESCO World Heritage Site. Opening hours and ticketing are set by the site, so check them before you go and tell us when you want to be collected.",
          "Visitors also ask about the Edge of the World (Jebel Fihrayn) escarpment north-west of the city. The last part of that road is unpaved, and an ordinary car may not be suitable. Ask us before you plan it and we will tell you honestly what is possible.",
        ],
      },
      {
        heading: "Long-distance travel from Riyadh",
        paragraphs: [
          "Riyadh sits in the middle of the Kingdom, so many long journeys start here. The Eastern Province is about four hours away: see [Riyadh to Dammam](/routes/riyadh-to-dammam). Qassim is about three and a half: see [Riyadh to Qassim](/routes/riyadh-to-qassim). For Umrah by road, see [Riyadh to Makkah](/routes/riyadh-to-makkah) and [Riyadh to Madinah](/routes/riyadh-to-madinah). These are long drives, so we plan rest and prayer stops with you.",
        ],
      },
      {
        heading: "Cross-border trips to the GCC",
        paragraphs: [
          "From Riyadh we also arrange cross-border journeys to neighbouring Gulf countries, including [Bahrain](/routes/riyadh-to-bahrain), [Qatar](/routes/riyadh-to-doha), [Kuwait](/routes/riyadh-to-kuwait), [Dubai](/routes/riyadh-to-dubai) and [Abu Dhabi](/routes/riyadh-to-abu-dhabi). Every passenger needs the right documents for the border. See [GCC cross-border transfers](/services/gcc-cross-border-transfers) for how these trips work.",
        ],
      },
    ],
    airportSlug: "riyadh-airport",
    routeSlugs: [
      "riyadh-to-dammam",
      "riyadh-to-qassim",
      "riyadh-to-makkah",
      "riyadh-to-madinah",
      "riyadh-to-bahrain",
      "riyadh-to-dubai",
    ],
    nearby: ["dammam", "al-khobar", "qassim", "hail", "makkah", "madinah"],
    faqs: [
      {
        question: "How far is King Khalid Airport from central Riyadh?",
        answer:
          "Roughly 35 km from Olaya, and longer to the southern districts. Allow extra time at rush hour.",
      },
      {
        question: "Can I book a driver for a whole day in Riyadh?",
        answer:
          "Yes. Tell us the start time, the stops you know about and roughly when you expect to finish, and we will confirm the vehicle and the price.",
      },
      {
        question: "Do you drive from Riyadh to Makkah or Madinah?",
        answer:
          "Yes. Both are long journeys of around 850 km, so we plan stops with you. Many travellers split the day or fly one way and drive the other.",
      },
      {
        question: "Can I travel from Riyadh to another GCC country by taxi?",
        answer:
          "Yes, we arrange cross-border trips to Bahrain, Qatar, Kuwait, the UAE and Oman. You are responsible for your own visa and entry documents.",
      },
      {
        question: "How do I get a Riyadh taxi price?",
        answer:
          "Send the pickup, the destination, the date and time, and the number of passengers and bags. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "dammam",
    name: "Dammam",
    tagline: "Eastern Province",
    metaTitle: "Dammam Taxi Service | Airport Transfers & Bahrain Trips",
    metaDescription:
      "Private taxi in Dammam: King Fahd Airport (DMM) transfers, rides to Al Khobar and Dhahran, trips to Riyadh, and cross-border travel to Bahrain, Qatar and Kuwait.",
    h1: "Dammam Taxi Service: Airport, City & Cross-Border Transfers",
    heroDescription:
      "Pre-booked private cars in Dammam for DMM airport transfers, rides around the Eastern Province and trips to Bahrain, Qatar and Kuwait.",
    intro:
      "Dammam, Al Khobar and Dhahran run into one another along the Gulf coast, and most visitors move between all three in a single trip. The airport is a long way north-west of the cities, the causeway to Bahrain starts on the edge of Al Khobar, and Riyadh is a four-hour drive inland. A pre-booked private taxi keeps those journeys simple, with one driver who knows where the meeting, the hotel or the border is.",
    facts: [
      { label: "Airport", value: "King Fahd International (DMM)" },
      { label: "Al Khobar", value: "Roughly 20 to 25 km, about 25 minutes" },
      { label: "Bahrain (Manama)", value: "Roughly 70 to 90 km via King Fahd Causeway" },
      { label: "Riyadh", value: "Roughly 400 km, about 4 hours" },
    ],
    sections: [
      {
        heading: "Airport transfers at King Fahd International",
        paragraphs: [
          "King Fahd International Airport is well outside the city, so the airport run is a proper drive rather than a short hop. Send us your flight number and the hotel or address, and we will plan the pickup around your arrival. For departures, we work back from your flight time. See [Dammam Airport taxi](/airports/dammam-airport).",
        ],
        cta: true,
      },
      {
        heading: "Dammam, Al Khobar and Dhahran",
        paragraphs: [
          "Many business visitors stay in Al Khobar and work in Dhahran or Dammam, or the other way round. Give us the full address or a pin rather than a company name, because large compounds and industrial areas have several gates. For daily commutes or a series of meetings, a driver for the day can be simpler. See [Al Khobar taxi service](/locations/al-khobar) and [business transportation](/services/business-transportation).",
        ],
      },
      {
        heading: "Across the border from the Eastern Province",
        paragraphs: [
          "Dammam is the natural starting point for road trips into the Gulf. Bahrain is on the other side of the King Fahd Causeway: see [Dammam to Bahrain](/routes/dammam-to-bahrain). Qatar is reached through the Salwa crossing: see [Dammam to Doha](/routes/dammam-to-doha). Kuwait is to the north through Al Khafji: see [Dammam to Kuwait](/routes/dammam-to-kuwait). The UAE is a longer drive: see [Dammam to Dubai](/routes/dammam-to-dubai).",
          "Border waiting times change with the day and the season, and are longest at weekends and holidays. Every passenger needs a valid passport and the right visa or entry permission. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
      {
        heading: "Inland to Riyadh and beyond",
        paragraphs: [
          "The road to Riyadh is about 400 km of motorway. See [Riyadh to Dammam](/routes/riyadh-to-dammam) for planning the journey in either direction. For Al Ahsa (Hofuf), tell us when you book and we will quote it as a separate trip.",
        ],
      },
    ],
    airportSlug: "dammam-airport",
    routeSlugs: [
      "dammam-to-bahrain",
      "dammam-to-doha",
      "dammam-to-kuwait",
      "dammam-to-dubai",
      "riyadh-to-dammam",
    ],
    nearby: ["al-khobar", "jubail", "riyadh", "qassim"],
    faqs: [
      {
        question: "How far is Dammam Airport from the city?",
        answer:
          "Roughly 40 to 50 km from central Dammam, and further from Al Khobar. Allow at least 40 minutes in normal traffic.",
      },
      {
        question: "Can you take me from Dammam to Bahrain?",
        answer:
          "Yes. The drive crosses the King Fahd Causeway. You need a valid passport and the right entry permission for Bahrain, and border time is extra.",
      },
      {
        question: "Do you go to Al Khobar and Dhahran?",
        answer:
          "Yes. We cover rides between Dammam, Al Khobar and Dhahran, and transfers from any of them to the airport.",
      },
      {
        question: "How do I get a Dammam taxi price?",
        answer:
          "Send the pickup, the destination, the date and time and the group size. For cross-border trips, also tell us the nationalities of the passengers. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "al-khobar",
    name: "Al Khobar",
    tagline: "Gulf Coast",
    metaTitle: "Al Khobar Taxi Service | Airport & Bahrain Causeway Rides",
    metaDescription:
      "Private taxi in Al Khobar for Dammam Airport (DMM) transfers, Corniche and Dhahran rides, and trips across the King Fahd Causeway to Bahrain.",
    h1: "Al Khobar Taxi Service: Airport, Corniche & Bahrain Transfers",
    heroDescription:
      "Private rides around Al Khobar and Dhahran, transfers to Dammam Airport and journeys across the causeway to Bahrain.",
    intro:
      "Al Khobar is the coastal end of the Eastern Province, with the Corniche, hotels and shopping districts close together and the King Fahd Causeway to Bahrain starting just outside the city. Visitors here are often on business in Dhahran, heading across to Bahrain, or flying in and out of King Fahd International Airport. We arrange private cars for all three.",
    facts: [
      { label: "Nearest airport", value: "King Fahd International (DMM), Dammam" },
      { label: "Dammam", value: "Roughly 20 to 25 km, about 25 minutes" },
      { label: "King Fahd Causeway", value: "The road link to Bahrain starts west of the city" },
      { label: "Riyadh", value: "Roughly 420 km, about 4 to 4.5 hours" },
    ],
    sections: [
      {
        heading: "The airport run from Al Khobar",
        paragraphs: [
          "King Fahd International Airport is on the far side of Dammam, so from Al Khobar the transfer is one of the longer airport drives in the region. For departures, tell us your flight time and where you are staying and we will suggest a pickup time with a sensible margin. See [Dammam Airport taxi](/airports/dammam-airport).",
        ],
        cta: true,
      },
      {
        heading: "Bahrain is next door",
        paragraphs: [
          "Al Khobar is the closest Saudi city to Bahrain. The causeway is about 25 km long and has immigration and customs on an island in the middle. Waiting time depends heavily on the day: Thursday evenings, Fridays and public holidays are the busiest. Everyone in the car needs a valid passport and the right entry permission. See [Dammam to Bahrain](/routes/dammam-to-bahrain), which covers the same crossing.",
        ],
      },
      {
        heading: "Business travel around Dhahran",
        paragraphs: [
          "Dhahran is home to large company compounds and campuses with controlled entry points. Give us the gate or the exact pin, and the name of the person you are visiting if security will ask. For several meetings in a day, book a driver who stays with you. See [business transportation](/services/business-transportation).",
        ],
      },
    ],
    airportSlug: "dammam-airport",
    routeSlugs: ["dammam-to-bahrain", "dammam-to-doha", "riyadh-to-dammam"],
    nearby: ["dammam", "jubail", "riyadh"],
    faqs: [
      {
        question: "How long does it take to reach Bahrain from Al Khobar?",
        answer:
          "The drive is under an hour without queues. Border waiting time is extra and varies a lot by day and season.",
      },
      {
        question: "Can you pick me up from a compound in Dhahran?",
        answer:
          "Yes. Send the exact pin and the gate to use, and tell us if the driver needs to be registered in advance.",
      },
      {
        question: "How do I get an Al Khobar taxi price?",
        answer:
          "Send the pickup, the destination, the date and time and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "yanbu",
    name: "Yanbu",
    tagline: "Red Sea Port",
    metaTitle: "Yanbu Taxi Service | Airport, Madinah & Jeddah Transfers",
    metaDescription:
      "Private taxi in Yanbu for Yanbu Airport (YNB) transfers, rides to the industrial city and the old town, and trips to Madinah and Jeddah.",
    h1: "Yanbu Taxi Service: Airport, Madinah & Jeddah Transfers",
    heroDescription:
      "Private cars around Yanbu and on the roads to Madinah and Jeddah, for business visitors, families and divers.",
    intro:
      "Yanbu is a Red Sea port in two parts: the older town of Yanbu Al-Bahr on the coast and the planned industrial city to the south. Visitors come for work at the industrial city, for the reefs offshore, or as a stop between Madinah and Jeddah. We arrange private transfers inside Yanbu and on the longer roads out of it.",
    facts: [
      { label: "Airport", value: "Prince Abdulmohsin bin Abdulaziz (YNB)" },
      { label: "Madinah", value: "Roughly 230 km, about 2.5 hours" },
      { label: "Jeddah", value: "Roughly 330 km, about 3.5 hours" },
    ],
    sections: [
      {
        heading: "Old town, coast and industrial city",
        paragraphs: [
          "The historic quarter of Yanbu Al-Bahr, with its coral-stone houses, is near the waterfront. The industrial city is a separate drive south along the coast, with company sites and residential areas of its own. When you book, tell us which part of Yanbu you mean and, for company sites, the gate.",
        ],
        cta: true,
      },
      {
        heading: "Madinah and Jeddah by road",
        paragraphs: [
          "Yanbu is the nearest port to Madinah, about two and a half hours away. See [Madinah to Yanbu](/routes/madinah-to-yanbu). Jeddah is further, about three and a half hours down the coast road. Some pilgrims combine a few days on the coast with their visit to Madinah, and we can plan both legs together.",
        ],
      },
      {
        heading: "Diving and beach trips",
        paragraphs: [
          "Divers often arrive with bulky gear. Tell us how many bags and cases you have so we send a vehicle with enough space, and give us the dive centre or resort address. See [the fleet](/fleet) for luggage space.",
        ],
      },
    ],
    routeSlugs: ["madinah-to-yanbu", "madinah-to-alula"],
    nearby: ["madinah", "jeddah", "alula", "makkah"],
    faqs: [
      {
        question: "Do you drive between Yanbu and Madinah?",
        answer: "Yes, in both directions. It is roughly 230 km, usually about two and a half hours.",
      },
      {
        question: "Can you collect me from Yanbu Airport?",
        answer:
          "Yes. Send your flight number and destination and we will plan the pickup around your arrival.",
      },
      {
        question: "How do I get a Yanbu taxi price?",
        answer:
          "Send the pickup, the destination, the date and the number of passengers and bags. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "alula",
    name: "AlUla",
    tagline: "Heritage Oasis",
    metaTitle: "AlUla Taxi Service | Airport, Hegra & Madinah Transfers",
    metaDescription:
      "Private taxi in AlUla for AlUla Airport (ULH) transfers, hotel and resort rides, and the road trip from Madinah, Tabuk or Hail.",
    h1: "AlUla Taxi Service: Airport, Hotel & Road Transfers",
    heroDescription:
      "Private cars for AlUla's airport, its spread-out resorts and the long scenic roads from Madinah and Tabuk.",
    intro:
      "AlUla is an oasis valley in the north-west, surrounded by sandstone cliffs and home to Hegra, Saudi Arabia's first UNESCO World Heritage Site. The town, the old quarter, the resorts and the heritage sites are spread across a wide area, and many visitors arrive by road from Madinah. We arrange airport transfers, rides between your hotel and the sites' meeting points, and the long drive in and out.",
    facts: [
      { label: "Airport", value: "AlUla International (ULH)" },
      { label: "Madinah", value: "Roughly 350 to 400 km, about 4 to 4.5 hours" },
      { label: "Tabuk", value: "Roughly 300 km, about 3.5 hours" },
    ],
    sections: [
      {
        heading: "Visiting Hegra and the heritage sites",
        paragraphs: [
          "Entry to Hegra and several other heritage sites is managed by the site operators, usually through booked tours that start from a visitor centre. We do not sell tickets. Book your visit through the official channels first, then tell us the meeting point and time, and we will plan the transfer from your hotel with time to spare.",
          "Other places visitors ask about include AlUla Old Town, Elephant Rock and the Maraya building. Opening times change with the season, so check them before you set a pickup.",
        ],
        cta: true,
      },
      {
        heading: "Resorts and long distances",
        paragraphs: [
          "Resorts and camps in AlUla can be a long way from the town and from each other, and some are reached by desert roads. Send the exact property name and, if you have it, a pin. At night, the roads are dark and quiet, so agree return pickups in advance rather than looking for a ride late.",
        ],
      },
      {
        heading: "The road from Madinah",
        paragraphs: [
          "Many visitors combine Madinah and AlUla. The drive north is about four hours through desert and mountains, with fuel and rest stops on the way. See [Madinah to AlUla](/routes/madinah-to-alula). From the north, Tabuk is about three and a half hours away.",
        ],
      },
    ],
    airportSlug: "alula-airport",
    routeSlugs: ["madinah-to-alula"],
    nearby: ["madinah", "tabuk", "hail", "yanbu"],
    faqs: [
      {
        question: "Can you book my Hegra tickets?",
        answer:
          "No. Book your visit through the official channels, then send us the meeting point and time and we will arrange the transfer.",
      },
      {
        question: "How long is the drive from Madinah to AlUla?",
        answer: "Usually about four to four and a half hours, plus any stops you want on the way.",
      },
      {
        question: "Can a driver wait while we visit a site?",
        answer:
          "Yes, if you book a waiting or return trip. Tell us the expected visit length and we will plan around it.",
      },
      {
        question: "How do I get an AlUla taxi price?",
        answer:
          "Send the pickup, the destination, the date and time and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "tabuk",
    name: "Tabuk",
    tagline: "Northwest Gateway",
    metaTitle: "Tabuk Taxi Service | Airport & AlUla Transfers",
    metaDescription:
      "Private taxi in Tabuk for Tabuk Airport (TUU) transfers, city rides, and long-distance trips to AlUla, Madinah and the Red Sea coast.",
    h1: "Tabuk Taxi Service: Airport, City & Long-Distance Rides",
    heroDescription:
      "Private cars in Tabuk and on the long roads to AlUla, Madinah and the coast of the north-west.",
    intro:
      "Tabuk is the largest city in Saudi Arabia's north-west and the gateway to a region of mountains, desert valleys and the northern Red Sea coast. Distances out of the city are long and services between towns can be sparse, so most visitors want a confirmed car and driver before they set off. We arrange airport transfers, city rides and long-distance journeys.",
    facts: [
      { label: "Airport", value: "Prince Sultan bin Abdulaziz (TUU)" },
      { label: "AlUla", value: "Roughly 300 km, about 3.5 hours" },
      { label: "Madinah", value: "Roughly 670 km, about 7 hours" },
    ],
    sections: [
      {
        heading: "Airport and city",
        paragraphs: [
          "Tabuk's airport is close to the city, so transfers to most hotels are short. Send your flight number and we will plan around your arrival. Inside the city we take single rides, returns and day bookings. See [Tabuk Airport taxi](/airports/tabuk-airport).",
        ],
        cta: true,
      },
      {
        heading: "Long drives in the north-west",
        paragraphs: [
          "From Tabuk, AlUla is about three and a half hours to the south-east, and Madinah about seven hours. The coast of the Gulf of Aqaba and the northern Red Sea is a few hours west. These roads cross open desert with long gaps between towns, so we plan fuel, rest and prayer stops before setting off, and we prefer daylight for the most remote stretches.",
        ],
      },
      {
        heading: "Choosing the right vehicle",
        paragraphs: [
          "For long distances, comfort matters more than on a short ride. Tell us how many passengers and bags you have, and whether you have camping or camera gear. An SUV or van gives more room on a full day on the road. See [the fleet](/fleet).",
        ],
      },
    ],
    airportSlug: "tabuk-airport",
    routeSlugs: ["madinah-to-alula"],
    nearby: ["alula", "madinah", "hail"],
    faqs: [
      {
        question: "Do you drive from Tabuk to AlUla?",
        answer: "Yes. It is roughly 300 km, usually about three and a half hours.",
      },
      {
        question: "Can we travel from Tabuk to Madinah by taxi?",
        answer:
          "Yes. It is a long journey of about seven hours, so we plan stops with you before you leave.",
      },
      {
        question: "How do I get a Tabuk taxi price?",
        answer:
          "Send the pickup, the destination, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "abha",
    name: "Abha",
    tagline: "Asir Highlands",
    metaTitle: "Abha Taxi Service | Airport, Khamis Mushait & Mountain Trips",
    metaDescription:
      "Private taxi in Abha for Abha Airport (AHB) transfers, rides to Khamis Mushait, trips to Al Soudah and Rijal Almaa, and the long road to Jeddah or Jazan.",
    h1: "Abha Taxi Service: Airport, Mountain & Intercity Rides",
    heroDescription:
      "Private cars in Abha and the Asir mountains, from the airport to Al Soudah, Rijal Almaa and the road to Jeddah.",
    intro:
      "Abha sits high in the Asir mountains in the south-west, with a cooler climate that draws visitors in summer. The roads around it climb and twist, viewpoints and villages are spread out, and fog can come down quickly. A private car with a driver who knows the mountain roads is the easiest way to see the area and to get to and from the airport.",
    facts: [
      { label: "Airport", value: "Abha International (AHB)" },
      { label: "Khamis Mushait", value: "Roughly 25 km, about 30 minutes" },
      { label: "Jazan", value: "Roughly 200 km, about 3 hours" },
      { label: "Jeddah", value: "Roughly 600 to 700 km, about 7 to 8 hours" },
    ],
    sections: [
      {
        heading: "Abha and Khamis Mushait",
        paragraphs: [
          "Abha and Khamis Mushait are close enough to work as one area, and the airport sits between them. We arrange airport transfers, hotel rides and trips between the two cities. In summer the area is busy with visitors, so book ahead. See [Abha Airport taxi](/airports/abha-airport).",
        ],
        cta: true,
      },
      {
        heading: "Al Soudah, Rijal Almaa and the mountains",
        paragraphs: [
          "Al Soudah, on the high slopes above Abha, is known for its views and cool air. Rijal Almaa, a village of tall stone houses, is down a steep descent to the west. Both make good half-day or full-day trips with a driver who waits. The mountain roads have tight bends and fog, so travel times are longer than the distance suggests, and we prefer daylight for the steepest sections.",
        ],
      },
      {
        heading: "Longer journeys from Abha",
        paragraphs: [
          "Jazan and the coast are about three hours away, down through the mountains. Jeddah is a full day's drive to the north. See [Jeddah to Abha](/routes/jeddah-to-abha) for planning that journey in either direction.",
        ],
      },
    ],
    airportSlug: "abha-airport",
    routeSlugs: ["jeddah-to-abha"],
    nearby: ["jazan", "taif", "jeddah"],
    faqs: [
      {
        question: "Can you take us to Al Soudah and back?",
        answer:
          "Yes. Book a return trip or a driver who waits, and tell us roughly how long you want to stay.",
      },
      {
        question: "Is it safe to drive the mountain roads at night?",
        answer:
          "Our drivers know the roads, but fog and tight bends make daylight the better choice for the steepest sections. We will tell you if we suggest another time.",
      },
      {
        question: "How do I get an Abha taxi price?",
        answer:
          "Send the pickup, the destination, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "qassim",
    name: "Qassim",
    tagline: "Central Region",
    metaTitle: "Qassim Taxi Service | Buraidah, Unaizah & Airport Rides",
    metaDescription:
      "Private taxi in Qassim for Buraidah and Unaizah, Qassim Airport (ELQ) transfers, and the road to Riyadh, Hail and Madinah.",
    h1: "Qassim Taxi Service: Buraidah, Unaizah & Intercity Rides",
    heroDescription:
      "Private cars in Buraidah and Unaizah, to and from Qassim Airport, and on the roads to Riyadh, Hail and Madinah.",
    intro:
      "Qassim, in the heart of Najd, is an agricultural region known for its dates, with Buraidah and Unaizah as its two main cities. It also sits on the road between Riyadh and Madinah, so many long journeys pass through it. We arrange rides inside the region, airport transfers and intercity travel.",
    facts: [
      { label: "Airport", value: "Prince Naif bin Abdulaziz International (ELQ)" },
      { label: "Riyadh", value: "Roughly 330 km, about 3.5 hours" },
      { label: "Hail", value: "Roughly 300 km, about 3 hours" },
      { label: "Madinah", value: "Roughly 500 km, about 5 hours" },
    ],
    sections: [
      {
        heading: "Buraidah and Unaizah",
        paragraphs: [
          "Buraidah and Unaizah are about 30 km apart, and the airport lies between them. When you book, tell us which city and district you are in. The date markets of Buraidah are busiest during the harvest season, and traffic around them can be heavy.",
        ],
        cta: true,
      },
      {
        heading: "On the road between Riyadh and Madinah",
        paragraphs: [
          "Qassim is a natural halfway point between Riyadh and Madinah. Some families travelling to Madinah for a visit break the journey here, while others go straight through. See [Riyadh to Qassim](/routes/riyadh-to-qassim) and [Riyadh to Madinah](/routes/riyadh-to-madinah).",
        ],
      },
    ],
    routeSlugs: ["riyadh-to-qassim", "riyadh-to-madinah"],
    nearby: ["riyadh", "hail", "madinah"],
    faqs: [
      {
        question: "Do you cover both Buraidah and Unaizah?",
        answer: "Yes, and transfers between them and to Qassim Airport.",
      },
      {
        question: "Can we break the Riyadh to Madinah drive in Qassim?",
        answer:
          "Yes. Tell us when you book and we will plan the trip as two legs with a stop in Qassim.",
      },
      {
        question: "How do I get a Qassim taxi price?",
        answer:
          "Send the pickup, the destination, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "hail",
    name: "Hail",
    tagline: "Northern Region",
    metaTitle: "Hail Taxi Service | Airport, Jubbah & Intercity Rides",
    metaDescription:
      "Private taxi in Hail for Hail Airport (HAS) transfers, trips to the Jubbah rock art site, and long-distance travel to Qassim, Riyadh and Madinah.",
    h1: "Hail Taxi Service: Airport, Rock Art & Intercity Rides",
    heroDescription:
      "Private cars in Hail, out to the rock art of Jubbah and on the long roads to Qassim, Riyadh and Madinah.",
    intro:
      "Hail lies between two mountain ranges in the north of the Kingdom and is surrounded by the sands of the Nafud desert. Visitors come for the forts and palaces in the city and for the ancient rock art at Jubbah, part of a UNESCO World Heritage Site. Distances here are long, so a private car is often the most practical way to get around.",
    facts: [
      { label: "Airport", value: "Hail International (HAS)" },
      { label: "Qassim (Buraidah)", value: "Roughly 300 km, about 3 hours" },
      { label: "Madinah", value: "Roughly 440 km, about 4.5 to 5 hours" },
      { label: "Riyadh", value: "Roughly 640 km, about 6 to 6.5 hours" },
    ],
    sections: [
      {
        heading: "In and around the city",
        paragraphs: [
          "Hail's historic sites include the A'arif Fort on its hill above the city and the Qishlah palace. We arrange airport transfers, hotel rides and short sightseeing trips. Check the opening times of each site before you set a pickup.",
        ],
        cta: true,
      },
      {
        heading: "Jubbah rock art",
        paragraphs: [
          "The rock art at Jubbah, north-west of Hail, is one of the two parts of the Rock Art in the Hail Region World Heritage Site. The drive crosses the edge of the Nafud. Visiting arrangements are set by the site, so confirm them first, then book a return trip with a driver who waits.",
        ],
      },
    ],
    routeSlugs: ["riyadh-to-qassim"],
    nearby: ["qassim", "riyadh", "madinah", "alula"],
    faqs: [
      {
        question: "Can you take us to Jubbah and back?",
        answer:
          "Yes. Book a return trip and tell us how long you want at the site. Check visiting arrangements with the site first.",
      },
      {
        question: "How do I get a Hail taxi price?",
        answer:
          "Send the pickup, the destination, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "jazan",
    name: "Jazan",
    tagline: "Southern Coast",
    metaTitle: "Jazan Taxi Service | Airport, Port & Abha Transfers",
    metaDescription:
      "Private taxi in Jazan for Jazan Airport (GIZ) transfers, rides to the Farasan ferry port, and trips up the mountains to Abha.",
    h1: "Jazan Taxi Service: Airport, Ferry Port & Abha Rides",
    heroDescription:
      "Private cars in Jazan, to the airport and the ferry port, and up the mountain road to Abha.",
    intro:
      "Jazan is a Red Sea city in the far south-west, with a hot coastal climate, the ferry to the Farasan Islands and green mountains inland. We arrange airport transfers, rides to the port and journeys up to Abha and Khamis Mushait.",
    facts: [
      { label: "Airport", value: "King Abdullah bin Abdulaziz Airport (GIZ)" },
      { label: "Abha", value: "Roughly 200 km, about 3 hours" },
      { label: "Jeddah", value: "Roughly 700 km, a full day's drive" },
    ],
    sections: [
      {
        heading: "Airport, city and ferry port",
        paragraphs: [
          "If you are taking the ferry to the Farasan Islands, check the sailing time and booking rules first, then tell us so we can get you to the port with time to spare. For flights, send your flight number and we will plan around your arrival.",
        ],
        cta: true,
      },
      {
        heading: "Up to Abha",
        paragraphs: [
          "The road from Jazan climbs from the coast into the Asir mountains. It takes about three hours to Abha and is steep and winding in places. See [Abha taxi service](/locations/abha) for what to expect there.",
        ],
      },
    ],
    routeSlugs: ["jeddah-to-abha"],
    nearby: ["abha", "jeddah"],
    faqs: [
      {
        question: "Can you take me to the Farasan ferry?",
        answer:
          "Yes. Tell us your sailing time and we will plan the pickup so you reach the port early.",
      },
      {
        question: "How do I get a Jazan taxi price?",
        answer:
          "Send the pickup, the destination, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "jubail",
    name: "Jubail",
    tagline: "Industrial Coast",
    metaTitle: "Jubail Taxi Service | Industrial City, Airport & Kuwait Rides",
    metaDescription:
      "Private taxi in Jubail for Jubail Industrial City site runs, Dammam Airport (DMM) transfers, rides to Dammam and Al Khobar, and trips north to Kuwait.",
    h1: "Jubail Taxi Service: Industrial City, Airport & Intercity Rides",
    heroDescription:
      "Private cars in Jubail and Jubail Industrial City, to Dammam Airport, around the Eastern Province and north to Kuwait.",
    intro:
      "Jubail is two places in one. The old town of Jubail sits on the Gulf coast, and to the south and east lies Jubail Industrial City, one of the largest industrial zones in the world, with plants, company compounds, residential districts and its own beaches. Most visitors are here for work, and their days are built around shift times, site gates and the drive to King Fahd International Airport. We arrange private cars for all of it.",
    facts: [
      { label: "Nearest airport", value: "King Fahd International (DMM), Dammam" },
      { label: "Dammam", value: "Roughly 90 to 100 km, about 1 hour" },
      { label: "Kuwait border (Al Khafji)", value: "Roughly 250 km, about 2.5 to 3 hours" },
      { label: "Riyadh", value: "Roughly 500 km, about 5 hours" },
    ],
    sections: [
      {
        heading: "Site runs in the industrial city",
        paragraphs: [
          "Jubail Industrial City is large, and plants, laydown yards and offices are spread across it with controlled gates. A company name is rarely enough for a driver: send the plant, the gate number or a map pin, and the name of the person who is expecting you. If the site needs drivers or vehicles registered in advance, tell us early so the paperwork is in place before the first pickup.",
          "For contractors and visiting engineers we arrange regular pickups for a week or longer, timed to your shifts. See [business transportation](/services/business-transportation).",
        ],
        cta: true,
      },
      {
        heading: "Airport transfers to King Fahd International",
        paragraphs: [
          "Jubail has no passenger airport of its own, so most people fly through King Fahd International in Dammam. It lies between Jubail and Dammam, which makes the transfer shorter from Jubail than from Al Khobar. Send your flight number for arrivals, and your flight time for departures, and we will plan the pickup. See [Dammam Airport taxi](/airports/dammam-airport).",
        ],
      },
      {
        heading: "Dammam, Al Khobar and the coast",
        paragraphs: [
          "Many people based in Jubail head south at weekends to Dammam and Al Khobar for shopping, the corniche or a meal out. The drive is about an hour on the coastal motorway. We can arrange a return trip or a driver for the evening. See [Dammam taxi service](/locations/dammam) and [Al Khobar taxi service](/locations/al-khobar).",
        ],
      },
      {
        heading: "North to Kuwait",
        paragraphs: [
          "Jubail is on the coastal road to Kuwait, so a trip north starts closer to the border than it does from Dammam. The crossing is at Al Khafji on the Saudi side and Al Nuwaiseeb on the Kuwaiti side. Every passenger needs a valid passport and the right entry permission, and Saudi residents need a valid exit and re-entry visa. See [Dammam to Kuwait](/routes/dammam-to-kuwait) and [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
      {
        heading: "Off-duty time in Jubail",
        paragraphs: [
          "The Fanateer beach and corniche in the industrial city are popular in the evenings and on weekends, and the old town has its own waterfront. Summers are hot and humid, so most people go out after sunset. If you want to be collected late, agree the time and place with the driver before you go.",
        ],
      },
    ],
    airportSlug: "dammam-airport",
    routeSlugs: ["dammam-to-kuwait", "dammam-to-bahrain", "riyadh-to-dammam"],
    nearby: ["dammam", "al-khobar", "riyadh"],
    faqs: [
      {
        question: "How far is Jubail from Dammam Airport?",
        answer:
          "King Fahd International lies between Jubail and Dammam. The transfer from Jubail usually takes under an hour in normal traffic.",
      },
      {
        question: "Can you arrange daily pickups to a plant in Jubail Industrial City?",
        answer:
          "Yes. Send the site, the gate, your shift times and the dates, and tell us if the driver must be registered at security in advance.",
      },
      {
        question: "Can you take me from Jubail to Kuwait?",
        answer:
          "Yes. The trip goes north along the coast to the Al Khafji crossing. Everyone needs a valid passport and the right entry permission, and border time is extra.",
      },
      {
        question: "Do you drive from Jubail to Riyadh?",
        answer: "Yes. It is roughly 500 km, usually about five hours, plus stops.",
      },
      {
        question: "How do I get a Jubail taxi price?",
        answer:
          "Send the pickup, the destination, the date and time and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
];

export const kingdomLocationCtaLines: Record<string, string> = {
  "locations/riyadh":
    "Send your Riyadh pickup, destination and time, and tell us if it is a single ride, a full day or a long-distance trip.",
  "locations/dammam":
    "Flying into DMM or crossing to Bahrain? Send your plan and group size and we will confirm the car and the price.",
  "locations/al-khobar":
    "Tell us whether you are heading to the airport, Dhahran or Bahrain, and we will confirm the car and the price.",
  "locations/yanbu":
    "Send your Yanbu pickup and where you are heading, and we will confirm a car with room for your bags.",
  "locations/alula":
    "Send your hotel, the site meeting point and the time, and we will plan the transfer with room to spare.",
  "locations/tabuk":
    "Planning a long drive from Tabuk? Send the route and date and we will plan the stops with you.",
  "locations/abha":
    "Tell us where you want to go in the mountains and when, and we will confirm the car and the price.",
  "locations/qassim":
    "Send your pickup in Buraidah or Unaizah and your destination, and we will confirm the car and the price.",
  "locations/hail":
    "Send your Hail pickup and plans, including any trip to Jubbah, and we will confirm the car and the price.",
  "locations/jazan":
    "Send your flight, sailing or Abha plans and your group size, and we will confirm the car and the price.",
  "locations/jubail":
    "Send your Jubail pickup, the site gate or destination and your shift or flight time, and we will confirm the car and the price.",
};
