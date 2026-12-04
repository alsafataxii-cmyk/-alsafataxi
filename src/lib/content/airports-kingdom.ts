import type { AirportPage } from "@/lib/content/airports";

// Airport pages outside the Jeddah, Madinah and Taif cluster.
export const kingdomAirportPages: AirportPage[] = [
  {
    slug: "riyadh-airport",
    name: "King Khalid International Airport",
    code: "RUH",
    city: "Riyadh",
    locationSlug: "riyadh",
    metaTitle: "Riyadh Airport Taxi & Transfers (RUH)",
    metaDescription:
      "Private transfers at King Khalid International Airport (RUH): pickups planned around your flight, rides to any Riyadh district, and onward trips to Qassim, Dammam and beyond.",
    h1: "Riyadh Airport Taxi: King Khalid International (RUH) Transfers",
    heroDescription:
      "Private pickups and drop-offs at King Khalid International Airport, with rides to hotels and offices across Riyadh and long-distance onward travel.",
    intro:
      "King Khalid International Airport is the main airport for the capital and one of the busiest in the Kingdom. It sits well north of the city centre, so the transfer to a hotel in Olaya, the financial district or the southern districts is a real drive. A pre-booked private car means the driver is planned around your flight and your bags go straight from the terminal to your door.",
    facts: [
      { label: "Code", value: "RUH" },
      { label: "Central Riyadh (Olaya)", value: "Roughly 35 km, about 30 to 45 minutes" },
      { label: "Qassim", value: "Roughly 330 km by road" },
      { label: "Dammam", value: "Roughly 400 km by road" },
    ],
    sections: [
      {
        heading: "Arriving at RUH",
        paragraphs: [
          "Send us your flight number, the date, the number of passengers and bags, and the address you are going to. We plan the pickup around your arrival and you can message us on WhatsApp once you have landed and again when you have your bags. The airport has several terminals, and your airline decides which one you use, so the flight number matters more than the terminal.",
        ],
        cta: true,
      },
      {
        heading: "Departures and rush hour",
        paragraphs: [
          "For flights home, we work back from your departure time. The drive to the airport is usually under an hour, but morning and late-afternoon traffic on King Fahd Road and the ring roads can add a lot. Tell us your flight time and where you are staying, and we will suggest a pickup time with a sensible margin.",
        ],
      },
      {
        heading: "Straight on to another city",
        paragraphs: [
          "Some travellers land in Riyadh and drive straight on to Qassim, the Eastern Province, or even across the border. If that is your plan, say so when you book and we will send a vehicle suited to a long day. See [Riyadh to Dammam](/routes/riyadh-to-dammam), [Riyadh to Qassim](/routes/riyadh-to-qassim) and [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    routeSlugs: ["riyadh-to-dammam", "riyadh-to-qassim", "riyadh-to-bahrain"],
    faqs: [
      {
        question: "Do I need to tell you my terminal?",
        answer:
          "Your flight number is enough. If you know the terminal, tell us, but it is not required.",
      },
      {
        question: "What if my flight is delayed?",
        answer:
          "Message us when you know and we will move the pickup. The flight number lets us see the change as well.",
      },
      {
        question: "Can you take me from RUH straight to another city?",
        answer:
          "Yes. Tell us the destination when you book and we will plan the vehicle and stops for the long drive.",
      },
      {
        question: "How do I get a Riyadh Airport transfer price?",
        answer:
          "Send the flight number, the destination and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "dammam-airport",
    name: "King Fahd International Airport",
    code: "DMM",
    city: "Dammam",
    locationSlug: "dammam",
    metaTitle: "Dammam Airport Taxi & Transfers (DMM)",
    metaDescription:
      "Private transfers at King Fahd International Airport (DMM) to Dammam, Al Khobar and Dhahran, with onward trips to Bahrain, Qatar and Riyadh.",
    h1: "Dammam Airport Taxi: King Fahd International (DMM) Transfers",
    heroDescription:
      "Private pickups and drop-offs at King Fahd International Airport, with rides to Dammam, Al Khobar, Dhahran and across the border to Bahrain.",
    intro:
      "King Fahd International Airport serves the whole Eastern Province, and it is a long way from the cities it serves. Dammam is the nearest, Al Khobar and Dhahran are further, and Bahrain is across the causeway beyond them. A pre-booked car takes you straight from arrivals to your address without stops.",
    facts: [
      { label: "Code", value: "DMM" },
      { label: "Central Dammam", value: "Roughly 40 to 50 km, about 40 minutes" },
      { label: "Al Khobar", value: "Roughly 50 to 60 km, about 45 to 60 minutes" },
      { label: "Bahrain (Manama)", value: "Roughly 100 km plus the causeway border" },
    ],
    sections: [
      {
        heading: "Arriving at DMM",
        paragraphs: [
          "Send us your flight number, the date, the group size and the address. We plan the pickup around your arrival, and you can message us on WhatsApp when you land and again once you have your bags. For company sites and compounds, give us the gate or pin.",
        ],
        cta: true,
      },
      {
        heading: "Flying out",
        paragraphs: [
          "Because the airport is far from Al Khobar and Dhahran, leave a good margin for departures. Tell us the flight time and where you are, and we will suggest a pickup time.",
        ],
      },
      {
        heading: "Landing in Dammam for Bahrain",
        paragraphs: [
          "Some travellers fly into Dammam and continue by road to Bahrain. The drive crosses the King Fahd Causeway, and border time is extra. Everyone needs a valid passport and the right entry permission for Bahrain. See [Dammam to Bahrain](/routes/dammam-to-bahrain).",
        ],
      },
    ],
    routeSlugs: ["dammam-to-bahrain", "riyadh-to-dammam", "dammam-to-doha"],
    faqs: [
      {
        question: "How long is the drive from DMM to Al Khobar?",
        answer: "Usually about 45 minutes to an hour, depending on the district and the traffic.",
      },
      {
        question: "Can I go straight from Dammam Airport to Bahrain?",
        answer:
          "Yes. Tell us when you book. You need the right documents for Bahrain, and border waiting time is extra.",
      },
      {
        question: "How do I get a Dammam Airport transfer price?",
        answer:
          "Send the flight number, the destination and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "alula-airport",
    name: "AlUla International Airport",
    code: "ULH",
    city: "AlUla",
    locationSlug: "alula",
    metaTitle: "AlUla Airport Taxi & Transfers (ULH)",
    metaDescription:
      "Private transfers at AlUla International Airport (ULH) to hotels, resorts and camps across AlUla, planned around your flight.",
    h1: "AlUla Airport Taxi: AlUla International (ULH) Transfers",
    heroDescription:
      "Private pickups at AlUla International Airport for hotels, resorts and camps spread across the valley.",
    intro:
      "AlUla's airport is small and the flights are few, which makes a confirmed pickup important: if you miss the moment when arrivals clear, there may be little else waiting. Resorts and camps in AlUla are far apart, so give us the exact property and we will plan the transfer.",
    facts: [
      { label: "Code", value: "ULH" },
      { label: "Madinah", value: "Roughly 350 to 400 km by road" },
    ],
    sections: [
      {
        heading: "Before you fly",
        paragraphs: [
          "Send the flight number, the date, the group size and the exact name of your hotel, resort or camp, with a pin if you have one. If your accommodation is on a desert track, tell us so we send a suitable vehicle.",
        ],
        cta: true,
      },
      {
        heading: "Flying in, driving out",
        paragraphs: [
          "Some visitors fly into AlUla and drive out to Madinah, or the other way round. That way you see the landscape once without making the long road trip twice. See [Madinah to AlUla](/routes/madinah-to-alula).",
        ],
      },
    ],
    routeSlugs: ["madinah-to-alula"],
    faqs: [
      {
        question: "What if my AlUla flight is delayed?",
        answer:
          "Message us as soon as you know. With few flights, early notice helps us keep your pickup on time.",
      },
      {
        question: "How do I get an AlUla Airport transfer price?",
        answer:
          "Send the flight number, your hotel or camp and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "abha-airport",
    name: "Abha International Airport",
    code: "AHB",
    city: "Abha",
    locationSlug: "abha",
    metaTitle: "Abha Airport Taxi & Transfers (AHB)",
    metaDescription:
      "Private transfers at Abha International Airport (AHB) to Abha, Khamis Mushait, Al Soudah and hotels across the Asir mountains.",
    h1: "Abha Airport Taxi: Abha International (AHB) Transfers",
    heroDescription:
      "Private pickups and drop-offs at Abha International Airport, with rides to Abha, Khamis Mushait and the mountain resorts.",
    intro:
      "Abha International Airport sits between Abha and Khamis Mushait and is busiest in the summer, when visitors come for the cooler mountain air. A pre-booked car takes you from arrivals to your hotel or chalet, including those up in the hills.",
    facts: [
      { label: "Code", value: "AHB" },
      { label: "Abha and Khamis Mushait", value: "Both a short drive from the terminal" },
      { label: "Jazan", value: "Roughly 200 km by road" },
    ],
    sections: [
      {
        heading: "Arriving at AHB",
        paragraphs: [
          "Send the flight number, the date, the group size and your hotel. In summer, book early, because the airport and the hotels are busy. If your accommodation is up in Al Soudah or another mountain area, tell us so we can plan the extra time on the climb.",
        ],
        cta: true,
      },
      {
        heading: "Departures",
        paragraphs: [
          "Fog can slow the mountain roads, especially in the morning and during the rainy season. For flights out, we suggest leaving a little earlier than the distance alone would suggest.",
        ],
      },
    ],
    routeSlugs: ["jeddah-to-abha"],
    faqs: [
      {
        question: "Can you take me from Abha Airport to Al Soudah?",
        answer: "Yes. Send your hotel name and flight number and we will plan the transfer.",
      },
      {
        question: "How do I get an Abha Airport transfer price?",
        answer:
          "Send the flight number, the destination and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "tabuk-airport",
    name: "Prince Sultan bin Abdulaziz Airport",
    code: "TUU",
    city: "Tabuk",
    locationSlug: "tabuk",
    metaTitle: "Tabuk Airport Taxi & Transfers (TUU)",
    metaDescription:
      "Private transfers at Tabuk's Prince Sultan bin Abdulaziz Airport (TUU) to hotels in the city and onward road trips to AlUla and the north-west.",
    h1: "Tabuk Airport Taxi: Prince Sultan bin Abdulaziz (TUU) Transfers",
    heroDescription:
      "Private pickups at Tabuk Airport for city hotels and long road journeys across the north-west.",
    intro:
      "Tabuk's airport is close to the city, so most hotel transfers are short. Many visitors, though, land here at the start of a longer trip across the north-west, to AlUla or the coast. Tell us your full plan and we will match the vehicle to it.",
    facts: [
      { label: "Code", value: "TUU" },
      { label: "AlUla", value: "Roughly 300 km by road" },
    ],
    sections: [
      {
        heading: "Arriving at TUU",
        paragraphs: [
          "Send the flight number, the date, the group size and where you are going. For a city hotel the transfer is quick. For a long drive straight after landing, we plan stops and a vehicle with space to rest.",
        ],
        cta: true,
      },
      {
        heading: "Onward to AlUla",
        paragraphs: [
          "AlUla is about three and a half hours away by road. Some visitors fly into Tabuk and out of AlUla, or the reverse. See [AlUla taxi service](/locations/alula).",
        ],
      },
    ],
    routeSlugs: ["madinah-to-alula"],
    faqs: [
      {
        question: "Can I go from Tabuk Airport straight to AlUla?",
        answer: "Yes. Tell us when you book and we will plan the drive and stops.",
      },
      {
        question: "How do I get a Tabuk Airport transfer price?",
        answer:
          "Send the flight number, the destination and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
];

export const kingdomAirportCtaLines: Record<string, string> = {
  "airports/riyadh-airport":
    "Send your flight number, group size and Riyadh address and we will confirm the car and the price.",
  "airports/dammam-airport":
    "Send your flight number and whether you are going to Dammam, Al Khobar, Dhahran or Bahrain.",
  "airports/alula-airport":
    "Send your flight number and your hotel, resort or camp, and we will plan the pickup.",
  "airports/abha-airport":
    "Send your flight number and your hotel in Abha, Khamis Mushait or the mountains.",
  "airports/tabuk-airport":
    "Send your flight number and your plans after landing, and we will match the car to the trip.",
};
