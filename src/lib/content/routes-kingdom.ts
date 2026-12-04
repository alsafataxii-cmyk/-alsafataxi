import type { RoutePage } from "@/lib/content/routes";

// Long-distance routes across Saudi Arabia, outside the Makkah, Madinah,
// Jeddah and Taif cluster. Distances and times are approximate.
export const kingdomRoutePages: RoutePage[] = [
  {
    slug: "riyadh-to-dammam",
    from: "Riyadh",
    to: "Dammam",
    distance: "Roughly 400 km",
    duration: "About 4 hours",
    metaDescription:
      "Private taxi from Riyadh to Dammam, Al Khobar or Dhahran: about four hours of motorway, door to door, with stops when you want them.",
    h1: "Riyadh to Dammam Taxi",
    heroDescription:
      "A private car from any Riyadh address to Dammam, Al Khobar or Dhahran, door to door.",
    intro:
      "The road between the capital and the Eastern Province is one of the busiest intercity routes in the Kingdom: about 400 km of motorway across open desert. A private car takes you from your door in Riyadh to your hotel, office or compound in Dammam, Al Khobar or Dhahran without changing, which matters most when you are travelling with bags, colleagues or family.",
    sections: [
      {
        heading: "Planning the drive",
        paragraphs: [
          "The journey usually takes about four hours. Leaving Riyadh in the morning or late-afternoon rush adds time before you reach the open road. There are service stations along the way for fuel, food and prayer. Tell us if you want a stop and we will plan it.",
          "Give us the exact destination. Dammam, Al Khobar and Dhahran are close together, but the difference between them can add half an hour at the end of a long trip.",
        ],
        cta: true,
      },
      {
        heading: "Car, train or flight",
        paragraphs: [
          "There is a passenger train between Riyadh and Dammam and frequent flights. Both mean getting to and from a station or airport at each end. A private car is door to door and keeps the group and bags together, which is often simpler for families and for business travellers with a fixed meeting.",
        ],
      },
      {
        heading: "Going on to Bahrain",
        paragraphs: [
          "If your trip continues across the causeway to Bahrain, you can book it as one journey. See [Riyadh to Bahrain](/routes/riyadh-to-bahrain).",
        ],
      },
    ],
    locationSlugs: ["riyadh", "dammam"],
    airportSlug: "dammam-airport",
    serviceSlugs: ["intercity-transfers", "business-transportation"],
    relatedRouteSlugs: ["riyadh-to-bahrain", "dammam-to-bahrain", "riyadh-to-qassim"],
    faqs: [
      {
        question: "How long does the Riyadh to Dammam taxi take?",
        answer: "Usually about four hours, plus any stops and time lost in city traffic at either end.",
      },
      {
        question: "Can you drop me in Al Khobar or Dhahran instead?",
        answer: "Yes. Give us the exact address and we will quote for it.",
      },
      {
        question: "How do I get a Riyadh to Dammam price?",
        answer:
          "Send both addresses, the date and time, and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-qassim",
    from: "Riyadh",
    to: "Qassim",
    distance: "Roughly 330 km",
    duration: "About 3.5 hours",
    metaDescription:
      "Private taxi from Riyadh to Buraidah or Unaizah in Qassim, about three and a half hours by motorway, door to door.",
    h1: "Riyadh to Qassim Taxi",
    heroDescription:
      "A private car from Riyadh to Buraidah, Unaizah or Qassim Airport.",
    intro:
      "Qassim is the first major region north-west of Riyadh on the road to Madinah. The drive is about 330 km of motorway to Buraidah, a little different for Unaizah. Families visiting relatives, business travellers and people heading on to Hail or Madinah all use this road.",
    sections: [
      {
        heading: "The journey",
        paragraphs: [
          "Allow about three and a half hours, more if you leave Riyadh at rush hour. Tell us whether you are going to Buraidah, Unaizah or another town in Qassim, and we will plan the timing.",
        ],
        cta: true,
      },
      {
        heading: "Continuing to Hail or Madinah",
        paragraphs: [
          "Hail is about three hours further north, and Madinah about five hours west. You can book the next leg separately or as one long trip. See [Hail taxi service](/locations/hail) and [Riyadh to Madinah](/routes/riyadh-to-madinah).",
        ],
      },
    ],
    locationSlugs: ["riyadh", "qassim"],
    serviceSlugs: ["intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-madinah", "riyadh-to-dammam"],
    faqs: [
      {
        question: "Do you go to Unaizah as well as Buraidah?",
        answer: "Yes. Tell us the exact town and address when you book.",
      },
      {
        question: "How do I get a Riyadh to Qassim price?",
        answer:
          "Send both addresses, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-makkah",
    from: "Riyadh",
    to: "Makkah",
    distance: "Roughly 870 km",
    duration: "About 8.5 to 9.5 hours",
    metaDescription:
      "Private taxi from Riyadh to Makkah for Umrah: a full day by road, planned with rest, prayer and miqat stops, door to your hotel.",
    h1: "Riyadh to Makkah Taxi",
    heroDescription:
      "A long-distance private car from Riyadh to your Makkah hotel for Umrah, planned around stops for rest, prayer and ihram.",
    intro:
      "Many families in Riyadh travel to Makkah for Umrah by road. It is a long day, about 870 km across the centre of the Kingdom, but it keeps the family and the luggage together from your door to your hotel. We plan the journey with you, including where to stop and where to enter ihram.",
    sections: [
      {
        heading: "Planning a long day",
        paragraphs: [
          "Expect eight and a half to nine and a half hours of driving, plus stops. Most travellers leave early in the morning to arrive in Makkah in the evening. We plan rest and prayer stops at service areas along the way, and for longer trips we can discuss whether a second driver or an overnight stop makes sense.",
        ],
        cta: true,
      },
      {
        heading: "Ihram and the miqat",
        paragraphs: [
          "Travellers coming from Riyadh usually pass the miqat at Qarn al-Manazil (As-Sail Al-Kabir) on the way to Makkah. Tell us if you want to stop there to enter ihram and we will plan the time. Entry to Makkah is restricted to Muslims, and there are checkpoints on the roads into the city, so keep passports and permits in your hand luggage.",
        ],
      },
      {
        heading: "Driving one way, flying the other",
        paragraphs: [
          "Some families drive to Makkah and fly home from Jeddah, or the reverse. See [Makkah to Jeddah Airport](/routes/makkah-to-jeddah-airport) and [Umrah transportation](/umrah-transportation).",
        ],
      },
    ],
    locationSlugs: ["riyadh", "makkah"],
    serviceSlugs: ["intercity-transfers", "hotel-transfers"],
    relatedRouteSlugs: ["riyadh-to-madinah", "makkah-to-madinah", "makkah-to-jeddah-airport"],
    faqs: [
      {
        question: "Can we stop at the miqat on the way?",
        answer: "Yes. Tell us when you book and we will plan a stop at Qarn al-Manazil.",
      },
      {
        question: "Is the drive too long for one day?",
        answer:
          "It is a full day. Many families do it in one go with stops. If you prefer, we can discuss splitting it.",
      },
      {
        question: "How do I get a Riyadh to Makkah price?",
        answer:
          "Send your Riyadh address, Makkah hotel, date and group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-madinah",
    from: "Riyadh",
    to: "Madinah",
    distance: "Roughly 850 km",
    duration: "About 8 to 9 hours",
    metaDescription:
      "Private taxi from Riyadh to Madinah through Qassim: a full day by road, door to your hotel near the Prophet's Mosque.",
    h1: "Riyadh to Madinah Taxi",
    heroDescription:
      "A long-distance private car from Riyadh to your Madinah hotel, through Qassim, with stops planned with you.",
    intro:
      "The road from Riyadh to Madinah runs north-west through Qassim, about 850 km in total. It is a full day in the car, so we plan it as a long journey with rest and prayer stops rather than as a simple transfer.",
    sections: [
      {
        heading: "The route",
        paragraphs: [
          "The motorway passes Buraidah in Qassim roughly a third of the way, which makes it a natural break. From there it is about five hours to Madinah. Allow eight to nine hours of driving in total, plus stops.",
        ],
        cta: true,
      },
      {
        heading: "Arriving near the Prophet's Mosque",
        paragraphs: [
          "Vehicle access around the Prophet's Mosque changes with the crowds. Send us your hotel name and we will agree the closest practical drop-off. See [Madinah taxi service](/locations/madinah).",
        ],
      },
    ],
    locationSlugs: ["riyadh", "qassim", "madinah"],
    serviceSlugs: ["intercity-transfers", "hotel-transfers"],
    relatedRouteSlugs: ["riyadh-to-qassim", "riyadh-to-makkah", "madinah-to-makkah"],
    faqs: [
      {
        question: "Can we break the journey in Qassim?",
        answer: "Yes. Tell us when you book and we will plan it as two legs.",
      },
      {
        question: "How do I get a Riyadh to Madinah price?",
        answer:
          "Send your Riyadh address, Madinah hotel, date and group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "jeddah-to-riyadh",
    from: "Jeddah",
    to: "Riyadh",
    distance: "Roughly 950 km",
    duration: "About 9.5 to 10.5 hours",
    metaDescription:
      "Private long-distance taxi from Jeddah to Riyadh across the Kingdom, planned with stops, for families and travellers with luggage.",
    h1: "Jeddah to Riyadh Taxi",
    heroDescription:
      "A private car from Jeddah to Riyadh, coast to capital, planned as a full day on the road.",
    intro:
      "Jeddah to Riyadh is one of the longest single journeys we arrange inside the Kingdom: about 950 km from the Red Sea to the capital. Travellers choose a car over a flight when they are moving house, carrying a lot of luggage, or travelling as a large family that would otherwise need several tickets.",
    sections: [
      {
        heading: "A full day on the road",
        paragraphs: [
          "Plan on nine and a half to ten and a half hours of driving, plus stops. An early start is best. We plan regular breaks for rest, food and prayer, and we can discuss an overnight stop for a more relaxed trip.",
        ],
        cta: true,
      },
      {
        heading: "When the car makes sense",
        paragraphs: [
          "A flight is faster for one or two people with little luggage. The car becomes worth it for families, groups and anyone carrying more than an airline allows. Tell us what you are carrying and we will suggest a vehicle. See [the fleet](/fleet).",
        ],
      },
    ],
    locationSlugs: ["jeddah", "riyadh"],
    serviceSlugs: ["intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-makkah", "riyadh-to-dammam"],
    faqs: [
      {
        question: "Can you carry a lot of luggage from Jeddah to Riyadh?",
        answer: "Tell us what you have and we will suggest a van or SUV with enough space.",
      },
      {
        question: "How do I get a Jeddah to Riyadh price?",
        answer:
          "Send both addresses, the date, the group size and what you are carrying. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "madinah-to-alula",
    from: "Madinah",
    to: "AlUla",
    distance: "Roughly 350 to 400 km",
    duration: "About 4 to 4.5 hours",
    metaDescription:
      "Private taxi from Madinah to AlUla, about four hours north through desert and mountains, door to your hotel, resort or camp.",
    h1: "Madinah to AlUla Taxi",
    heroDescription:
      "A private car from your Madinah hotel to AlUla's hotels, resorts and camps.",
    intro:
      "Visitors to Madinah increasingly add a few days in AlUla. The road north is about four hours through desert and mountain scenery, and a private car lets you stop when you want, take photos and arrive at a resort that may be far from the town.",
    sections: [
      {
        heading: "The drive north",
        paragraphs: [
          "Allow about four to four and a half hours, plus stops. The road passes through open country with long gaps between towns, so we plan fuel and rest stops before setting off. Travelling in daylight lets you see the landscape and is easier at the AlUla end, where resorts are often on quiet roads.",
        ],
        cta: true,
      },
      {
        heading: "Arriving in AlUla",
        paragraphs: [
          "Send the exact name of your hotel, resort or camp and a pin if you have one. If you have booked a site visit for the day you arrive, tell us the time so we can judge whether it fits. See [AlUla taxi service](/locations/alula).",
        ],
      },
    ],
    locationSlugs: ["madinah", "alula"],
    airportSlug: "alula-airport",
    serviceSlugs: ["intercity-transfers"],
    relatedRouteSlugs: ["madinah-to-yanbu", "madinah-to-makkah"],
    faqs: [
      {
        question: "Can we stop on the way to AlUla?",
        answer: "Yes. Tell us what you would like and we will plan the stops.",
      },
      {
        question: "How do I get a Madinah to AlUla price?",
        answer:
          "Send your Madinah hotel, AlUla accommodation, date and group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "madinah-to-yanbu",
    from: "Madinah",
    to: "Yanbu",
    distance: "Roughly 230 km",
    duration: "About 2.5 hours",
    metaDescription:
      "Private taxi from Madinah to Yanbu on the Red Sea coast, about two and a half hours, door to door.",
    h1: "Madinah to Yanbu Taxi",
    heroDescription:
      "A private car from Madinah to Yanbu's old town, coast or industrial city.",
    intro:
      "Yanbu is the closest stretch of Red Sea coast to Madinah, about two and a half hours west. Families add a few days by the sea after their visit to Madinah, and business travellers head to the industrial city.",
    sections: [
      {
        heading: "The journey",
        paragraphs: [
          "Allow about two and a half hours. Tell us whether you are going to Yanbu Al-Bahr, a beach resort or the industrial city, which is a separate drive south. See [Yanbu taxi service](/locations/yanbu).",
        ],
        cta: true,
      },
    ],
    locationSlugs: ["madinah", "yanbu"],
    serviceSlugs: ["intercity-transfers"],
    relatedRouteSlugs: ["madinah-to-alula", "madinah-to-jeddah"],
    faqs: [
      {
        question: "Do you also drive from Yanbu back to Madinah?",
        answer: "Yes. Tell us the date and your Madinah hotel and we will plan the return.",
      },
      {
        question: "How do I get a Madinah to Yanbu price?",
        answer:
          "Send both addresses, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "jeddah-to-abha",
    from: "Jeddah",
    to: "Abha",
    distance: "Roughly 600 to 700 km",
    duration: "About 7 to 8 hours",
    metaDescription:
      "Private taxi from Jeddah to Abha in the Asir mountains: a long day by road, with stops and a vehicle suited to the climb.",
    h1: "Jeddah to Abha Taxi",
    heroDescription:
      "A private car from Jeddah south to Abha and Khamis Mushait, planned as a full day on the road.",
    intro:
      "Many Jeddah families head to Abha in summer for the cooler mountain air. The drive south is long, about seven to eight hours, and ends with a climb into the Asir mountains. A private car lets you carry what you need for a family holiday and stop when you want.",
    sections: [
      {
        heading: "Planning the drive",
        paragraphs: [
          "Leave early and plan stops for rest and prayer. The final mountain section has bends and can be foggy, so we prefer to reach it in daylight. Tell us your hotel or chalet in Abha, Khamis Mushait or Al Soudah. See [Abha taxi service](/locations/abha).",
        ],
        cta: true,
      },
    ],
    locationSlugs: ["jeddah", "abha"],
    airportSlug: "abha-airport",
    serviceSlugs: ["intercity-transfers"],
    relatedRouteSlugs: ["jeddah-to-taif", "jeddah-to-riyadh"],
    faqs: [
      {
        question: "Do you drive from Abha back to Jeddah?",
        answer: "Yes. Book the return separately or together with the outbound trip.",
      },
      {
        question: "How do I get a Jeddah to Abha price?",
        answer:
          "Send both addresses, the date and the group size. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
];

export const kingdomRouteNotes: Record<string, { goodFor: string; planFor: string }> = {
  "riyadh-to-dammam": {
    goodFor: "Business trips and families moving between the capital and the Gulf coast.",
    planFor: "City traffic at both ends and the exact Dammam, Al Khobar or Dhahran address.",
  },
  "riyadh-to-qassim": {
    goodFor: "Family visits to Buraidah and Unaizah, and the first leg towards Madinah.",
    planFor: "Rush hour leaving Riyadh.",
  },
  "riyadh-to-makkah": {
    goodFor: "Families travelling for Umrah by road.",
    planFor: "A full day, rest stops and the miqat at Qarn al-Manazil.",
  },
  "riyadh-to-madinah": {
    goodFor: "Families visiting Madinah by road.",
    planFor: "A full day and a break in Qassim if wanted.",
  },
  "jeddah-to-riyadh": {
    goodFor: "Large families and travellers with a lot of luggage.",
    planFor: "An early start and a full day on the road.",
  },
  "madinah-to-alula": {
    goodFor: "Adding AlUla to a visit to Madinah.",
    planFor: "Long gaps between towns and the exact resort location.",
  },
  "madinah-to-yanbu": {
    goodFor: "A few days on the Red Sea after Madinah.",
    planFor: "Which part of Yanbu you are going to.",
  },
  "jeddah-to-abha": {
    goodFor: "Summer trips to the cooler mountains.",
    planFor: "A long day and the mountain climb in daylight.",
  },
};

export const kingdomRouteCtaLines: Record<string, string> = {
  "routes/riyadh-to-dammam":
    "Send your Riyadh pickup and the Dammam, Al Khobar or Dhahran address, and we will confirm the car and the price.",
  "routes/riyadh-to-qassim":
    "Send your Riyadh pickup and your Qassim address, and we will confirm the car and the price.",
  "routes/riyadh-to-makkah":
    "Send your Riyadh address, Makkah hotel and whether you want the miqat stop, and we will plan the day.",
  "routes/riyadh-to-madinah":
    "Send your Riyadh address and Madinah hotel, and tell us if you want to break the journey in Qassim.",
  "routes/jeddah-to-riyadh":
    "Tell us your group size and what you are carrying, and we will suggest a vehicle for the long drive.",
  "routes/madinah-to-alula":
    "Send your Madinah hotel and your AlUla accommodation, and we will plan the drive north.",
  "routes/madinah-to-yanbu":
    "Send your Madinah hotel and your Yanbu address, and we will confirm the car and the price.",
  "routes/jeddah-to-abha":
    "Send your Jeddah pickup and your Abha hotel or chalet, and we will plan the drive south.",
};
