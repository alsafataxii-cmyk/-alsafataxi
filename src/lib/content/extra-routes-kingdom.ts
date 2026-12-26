import type { ContentSection, Faq } from "@/lib/content/types";

// Hand-written depth for the long-distance Saudi routes outside the
// Makkah, Madinah, Jeddah and Taif cluster. Each entry is specific to its
// journey. Distances, times and rules are approximate or change over time,
// so the copy points travellers to official sources where it matters.
export const kingdomRouteExtras: Record<string, { sections: ContentSection[]; faqs: Faq[] }> = {
  "riyadh-to-dammam": {
    sections: [
      {
        heading: "Leaving Riyadh without losing an hour",
        paragraphs: [
          "Most of the time lost on this route is lost inside Riyadh. The capital is large, and a pickup in the north of the city on a weekday morning can take a long time just to reach the eastern exit towards Dammam. If your meeting or check-in on the coast is fixed, tell us the time you must arrive rather than the time you want to leave, and we will suggest a pickup that allows for the city traffic.",
          "Early starts work well. Leaving before the morning rush, or after it has eased, often makes the difference between a four-hour trip and a five-hour one.",
        ],
      },
      {
        heading: "Business trips and same-day returns",
        paragraphs: [
          "Plenty of travellers make this trip for a single meeting, a site visit in Dhahran or Jubail, or a day at an office in Al Khobar, and want to be back in Riyadh the same night. That is around eight hours in the car, so a same-day return works best when the driver waits or returns for you at an agreed time. Tell us the plan when you book and we will price it as one job. See [business transportation](/services/business-transportation).",
        ],
        bullets: [
          "Send the address of each stop, not just the city.",
          "Tell us if a colleague joins or leaves along the way.",
          "Give a contact number for the site gate or reception if access is controlled.",
        ],
      },
      {
        heading: "Arriving from King Fahd International Airport instead",
        paragraphs: [
          "If you fly into Dammam rather than drive, King Fahd International Airport (DMM) is a long way north-west of the city centre, and the transfer into Al Khobar can take longer than people expect. See [Dammam Airport taxi](/airports/dammam-airport) for that journey, and [Dammam taxi service](/locations/dammam) for getting around once you are there.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can the driver wait and bring me back to Riyadh the same day?",
        answer:
          "Yes. Tell us how long you expect to be and we will quote for a wait and return as one booking.",
      },
      {
        question: "Can you pick up from Riyadh airport and go straight to Dammam?",
        answer:
          "Yes. Send your flight number and we will meet you at King Khalid International Airport and drive directly to the Eastern Province.",
      },
      {
        question: "Can we stop in Al Ahsa or Hofuf on the way?",
        answer:
          "Al Ahsa is to the south of the direct road, so a stop there adds time. Tell us and we will plan it as part of the trip.",
      },
    ],
  },

  "riyadh-to-qassim": {
    sections: [
      {
        heading: "Buraidah, Unaizah and the towns in between",
        paragraphs: [
          "Qassim is a region, not a single city, and the last part of the journey depends on where you are going. Buraidah is the regional capital and the usual end point. Unaizah lies a short drive south of it, and smaller towns such as Ar Rass and Al Bukayriyah are further out. A family visit often ends at a house in a residential district with no signposted street name, so a map pin from your relatives is the best way to make sure the driver goes straight to the door.",
        ],
      },
      {
        heading: "Visiting during the date season",
        paragraphs: [
          "Qassim is known across the Kingdom for its dates, and the harvest season in late summer brings a lot of visitors to Buraidah's date market and the farms around it. If you are coming back to Riyadh with boxes of dates for the family, tell us roughly how many so the car has the boot space. Cartons travel better flat in the boot than stacked on a seat.",
        ],
      },
      {
        heading: "A return trip from Qassim to Riyadh",
        paragraphs: [
          "Many travellers book this route both ways, for example a weekend with relatives. You can book the return when you book the outbound trip, or message us from Qassim when your plans are clear. For a flight out of Riyadh, give us the flight time and we will work back from it. See [Riyadh Airport taxi](/airports/riyadh-airport) and [Qassim taxi service](/locations/qassim).",
        ],
        cta: true,
      },
    ],
    faqs: [
      {
        question: "How long does the Riyadh to Qassim taxi take?",
        answer:
          "Usually about three and a half hours to Buraidah, plus any stops and city traffic when you leave Riyadh.",
      },
      {
        question: "Can you collect us from Qassim Airport?",
        answer:
          "Yes. Send your flight number and destination and we will plan the pickup at the airport near Buraidah.",
      },
      {
        question: "Can we book the return from Qassim to Riyadh at the same time?",
        answer: "Yes. Give us both dates and we will confirm the outbound and return trips together.",
      },
    ],
  },

  "riyadh-to-makkah": {
    sections: [
      {
        heading: "The road through Taif",
        paragraphs: [
          "The usual road from Riyadh to Makkah runs west across Najd and comes down past Taif before descending to Makkah. That makes Taif a natural place for a longer break. Some families choose to spend a night there, enjoy the cooler air, and do the last short stage to Makkah fresh the next morning. If you want to split the journey this way, see [Taif to Makkah](/routes/taif-to-makkah) and [Taif taxi service](/locations/taif).",
        ],
      },
      {
        heading: "Travelling with children and older relatives",
        paragraphs: [
          "Nine hours is a long time in a car for a young child or an elderly parent. Plan a stop roughly every two hours, keep water, snacks and any medicines in the cabin rather than the boot, and dress in layers, because the air-conditioning in the car and the heat outside at service stations can feel very different. If someone uses a wheelchair or walking frame, tell us so we send a vehicle with room for it.",
          "If anyone in the group finds long journeys hard, consider flying one way. Many families drive to Makkah with the luggage and fly back to Riyadh from Jeddah.",
        ],
        cta: true,
      },
      {
        heading: "Arriving at your Makkah hotel",
        paragraphs: [
          "Traffic around the Haram is controlled, and some hotels near the mosque can only be reached from certain roads or at certain times. Send us your hotel name in advance and we will agree the closest practical drop-off. If you plan to perform Umrah on arrival, tell us whether you want to go to the hotel first to leave your bags. See [Makkah taxi service](/locations/makkah).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we stay overnight in Taif and continue to Makkah the next day?",
        answer:
          "Yes. Tell us when you book and we will plan the trip as two stages, with a pickup from your Taif hotel the next morning.",
      },
      {
        question: "Do you also drive from Makkah back to Riyadh?",
        answer:
          "Yes. Send your Makkah hotel, your checkout time and your Riyadh address, and we will plan the return.",
      },
      {
        question: "What vehicle is best for a family going from Riyadh to Makkah?",
        answer:
          "For a long day with luggage, most families choose an SUV or a van such as the Hyundai Staria. Tell us the group size and bags and we will suggest one. See the fleet page.",
      },
    ],
  },

  "riyadh-to-madinah": {
    sections: [
      {
        heading: "Arriving at the right time of day",
        paragraphs: [
          "Leaving Riyadh at dawn usually brings you into Madinah by mid to late afternoon, which leaves time to check in, rest and walk to the Prophet's Mosque for the evening prayers. A later start means arriving after dark, when the streets around the mosque are often at their busiest after Isha. Tell us what you want to do on arrival and we will suggest a departure time.",
        ],
        cta: true,
      },
      {
        heading: "Combining Madinah and Makkah in one trip",
        paragraphs: [
          "Many families from Riyadh visit both holy cities in a single trip: Riyadh to Madinah, a few days there, then [Madinah to Makkah](/routes/madinah-to-makkah) for Umrah, and home either by road or by flight from Jeddah. Booking each leg with us keeps the planning in one place. If you are going on to Makkah, remember that pilgrims travelling from Madinah enter ihram at Dhul Hulaifah, close to the city.",
        ],
      },
      {
        heading: "Visiting the historic sites",
        paragraphs: [
          "Once you are settled, a [Ziyarat tour](/services/ziyarat-tours) covers places such as Quba Mosque, Mount Uhud and Masjid al-Qiblatayn in a few hours. It is easy to add one to your stay and saves arranging separate taxis for each site.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does the Riyadh to Madinah taxi take?",
        answer:
          "Usually eight to nine hours of driving, plus stops. Leaving at dawn generally gets you to Madinah in the afternoon.",
      },
      {
        question: "Can you take us on from Madinah to Makkah later in the trip?",
        answer:
          "Yes. Book it with the outbound journey or message us from Madinah, and tell us if you want the miqat stop at Dhul Hulaifah.",
      },
      {
        question: "Do you drive from Madinah back to Riyadh?",
        answer:
          "Yes. Send your Madinah hotel, your checkout time and your Riyadh address, and we will plan the return.",
      },
    ],
  },

  "jeddah-to-riyadh": {
    sections: [
      {
        heading: "Moving house or changing jobs",
        paragraphs: [
          "A good share of Jeddah to Riyadh bookings are one-way moves: a new job in the capital, a family relocating, or students starting university. Airline baggage limits make that expensive by air, and a removal company is often more than you need for suitcases, boxes and a few household items. A large van carries a family and its essentials in one trip. Tell us roughly how many suitcases and boxes you have, and whether anything is fragile or oversized, so we can send the right vehicle.",
        ],
        bullets: [
          "Label boxes you will need on the first night.",
          "Keep documents, medicines and valuables in the cabin with you.",
          "Send your new Riyadh address with a map pin, especially in new districts.",
        ],
      },
      {
        heading: "The route out of Jeddah",
        paragraphs: [
          "The road east from Jeddah passes the Makkah area before climbing towards Taif and crossing the centre of the Kingdom. Entry to Makkah itself is for Muslims only, so if anyone in the group is not Muslim, tell us when you book and we will use the roads that bypass the city. Either way, the first hour out of Jeddah can be slow in traffic, so an early start helps.",
        ],
        cta: true,
      },
      {
        heading: "Breaking the journey",
        paragraphs: [
          "Taif, about two hours from Jeddah, is the obvious place for a long break or an overnight stop if you want to split the trip. Beyond that, the road crosses long stretches of open country with service stations at intervals, and we plan fuel, food and prayer stops before setting off.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it cheaper to drive or fly from Jeddah to Riyadh?",
        answer:
          "For one or two people with little luggage, flying is usually cheaper and faster. For a family or anyone carrying a lot, one car can work out better. Send your details and we will give you a price to compare.",
      },
      {
        question: "Can we stop overnight on the way to Riyadh?",
        answer: "Yes. Many travellers stop in Taif. Tell us when you book and we will plan the trip over two days.",
      },
      {
        question: "Do you drive from Riyadh to Jeddah as well?",
        answer:
          "Yes. Send both addresses, the date and the group size and we will plan the trip in the other direction.",
      },
    ],
  },

  "madinah-to-alula": {
    sections: [
      {
        heading: "Book your AlUla tickets before you travel",
        paragraphs: [
          "Most of AlUla's well-known sites, including Hegra, are visited on timed tours booked in advance through the official AlUla channels, and popular slots sell out during the cooler months. Check what you want to see and book it before you set the date of your transfer. If your first tour is on the afternoon you arrive, tell us the start time so we can leave Madinah early enough, with a margin for the drive.",
        ],
        cta: true,
      },
      {
        heading: "When to go",
        paragraphs: [
          "AlUla is at its best from autumn to spring, when the days are warm rather than hot and the nights can be genuinely cold in the desert. That is also when most events and festivals take place, and when resorts fill up. In summer the daytime heat is intense, and travelling early in the day is more comfortable. Pack a warm layer for the evenings whatever the season.",
        ],
      },
      {
        heading: "Getting around once you are there",
        paragraphs: [
          "Hotels, resorts and camps in AlUla are spread across a large area, some far from the old town, and the heritage sites are further still. If you have not arranged local transport, tell us and we can discuss a driver for your days in AlUla. See [AlUla taxi service](/locations/alula) and [AlUla Airport taxi](/airports/alula-airport) if you plan to fly out.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to book Hegra before I travel to AlUla?",
        answer:
          "Visits to Hegra and several other sites are on booked, timed tours. Check and book through the official AlUla channels before you fix your travel date.",
      },
      {
        question: "Can you drive us back from AlUla to Madinah?",
        answer:
          "Yes. Send your AlUla accommodation, checkout time and Madinah hotel, and we will plan the return.",
      },
      {
        question: "Can you take us from AlUla to the airport for our flight home?",
        answer:
          "Yes. Send your flight time and we will plan the pickup from your hotel or camp to AlUla Airport.",
      },
    ],
  },

  "madinah-to-yanbu": {
    sections: [
      {
        heading: "Old town, waterfront or industrial city",
        paragraphs: [
          "Yanbu has three quite different destinations. Yanbu Al-Bahr is the old port town, with its historic quarter and the corniche. The beach resorts and diving spots are spread along the coast to the north and south. Yanbu Industrial City, where the refineries and many companies are, is a separate area south of the town with its own housing and hotels. Tell us which one you need, because the difference adds time at the end of the trip.",
        ],
      },
      {
        heading: "Diving and snorkelling trips",
        paragraphs: [
          "Yanbu's reefs draw divers and snorkellers, and many trips start early in the morning from a marina or dive centre. If you are coming from Madinah for a dive day, tell us the meeting time and place and we will plan the drive around it. Bags of dive gear take space, so mention them when you book. If you are flying home soon after, check the dive centre's advice on how long to wait between your last dive and your flight.",
        ],
        cta: true,
      },
      {
        heading: "Continuing along the coast",
        paragraphs: [
          "Yanbu is on the coastal road between Madinah and Jeddah, so some travellers combine a few days by the sea with the journey south. See [Madinah to Jeddah](/routes/madinah-to-jeddah) and [Jeddah taxi service](/locations/jeddah) if you are heading that way next.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does the Madinah to Yanbu taxi take?",
        answer:
          "Usually about two and a half hours to Yanbu Al-Bahr, a little longer to the industrial city or resorts further along the coast.",
      },
      {
        question: "Can you take us on from Yanbu to Jeddah?",
        answer:
          "Yes. Send your Yanbu address, the date and your Jeddah address or flight time, and we will plan that leg.",
      },
      {
        question: "Can you collect us from Yanbu Airport?",
        answer: "Yes. Send your flight number and destination and we will plan the pickup.",
      },
    ],
  },

  "jeddah-to-abha": {
    sections: [
      {
        heading: "Coast road or mountain road",
        paragraphs: [
          "There are two main ways to drive from Jeddah to Abha. The coastal road runs south along the Red Sea and then climbs steeply into the Asir mountains near the end. The mountain road goes inland through Taif and Al Baha along the high plateau, with green valleys and villages but more bends. The coastal road is often quicker; the mountain road is the scenic choice. Tell us which you prefer, or let us suggest one based on the date and your group.",
        ],
        cta: true,
      },
      {
        heading: "Summer crowds and fog",
        paragraphs: [
          "Abha's mild summer brings a lot of visitors from across the Kingdom, and the roads into the city and up to Al Soudah can be busy in the evenings and during the school holidays. Fog and low cloud are common in the mountains, especially in the afternoons, and can slow traffic right down. Arriving before the evening and leaving a margin for weather makes the last stage easier.",
          "Anyone who gets car sick should sit at the front and take any medicine before the climb rather than during it.",
        ],
      },
      {
        heading: "Staying in Abha",
        paragraphs: [
          "Accommodation ranges from city hotels in Abha and Khamis Mushait to chalets and rented houses on the mountainsides. Some are on steep or unmarked lanes, so send a map pin and the host's phone number. If you want a driver for day trips while you are there, see [Abha taxi service](/locations/abha), or fly home from [Abha Airport](/airports/abha-airport).",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does the Jeddah to Abha taxi take?",
        answer:
          "Usually seven to eight hours of driving, plus stops. The mountain road through Taif and Al Baha can take longer than the coast road.",
      },
      {
        question: "Can we go through Taif and Al Baha instead of the coast?",
        answer: "Yes. Tell us when you book and we will plan the mountain route with suitable stops.",
      },
      {
        question: "Can you take us to Khamis Mushait or Al Soudah?",
        answer: "Yes. Send the exact address or a map pin and we will quote for it.",
      },
    ],
  },
};
