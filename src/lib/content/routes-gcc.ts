import type { RoutePage } from "@/lib/content/routes";

// Cross-border routes from Saudi Arabia to neighbouring GCC countries.
// The client runs these as Saudi-to-GCC (and back) journeys only, not local
// taxi service inside other GCC countries. Distances and times are approximate,
// and border time is always extra.
const docsAnswer =
  "Every passenger needs a valid passport and the right visa or entry permission for the destination. Residents of Saudi Arabia also need a valid exit and re-entry visa. We cannot arrange visas.";

export const gccRoutePages: RoutePage[] = [
  {
    slug: "riyadh-to-dubai",
    from: "Riyadh",
    to: "Dubai",
    distance: "Roughly 1,000 to 1,100 km",
    duration: "About 11 to 13 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Riyadh to Dubai through the Al Batha and Ghuwaifat crossing. A long day by road, planned with stops; border time is extra.",
    h1: "Riyadh to Dubai Taxi",
    heroDescription:
      "A private car from Riyadh to Dubai by road, across the Saudi–UAE border at Al Batha and Ghuwaifat.",
    intro:
      "Riyadh to Dubai by road is a long journey: roughly 1,000 km east through Al Ahsa, then along the Gulf to the UAE border at Al Batha, and on through Abu Dhabi emirate to Dubai. Families choose it when they are carrying a lot, travelling as a large group, or simply prefer one car from door to door over two airports.",
    sections: [
      {
        heading: "The Al Batha and Ghuwaifat crossing",
        paragraphs: [
          "The main road crossing between Saudi Arabia and the UAE is Al Batha on the Saudi side and Ghuwaifat on the UAE side. You pass Saudi exit control and then UAE entry. Waiting time varies a lot, and is longest around weekends, school holidays and Eid. Lorries use separate lanes, but cars can still queue.",
        ],
        cta: true,
      },
      {
        heading: "Making the day work",
        paragraphs: [
          "With eleven hours or more of driving and the border on top, this is a very long day. We plan an early start and regular stops for rest, food and prayer. For a more comfortable trip, we can discuss an overnight stop, for example in Al Ahsa.",
          "Tell us the exact address in Dubai. The city is spread out, and the difference between Jebel Ali and Deira adds time at the end of the trip.",
        ],
      },
      {
        heading: "Documents",
        paragraphs: [
          "Every passenger needs a valid passport and the right entry permission for the UAE, which depends on nationality and residency. Check with the official UAE authorities before you travel. Residents of Saudi Arabia also need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["riyadh"],
    airportSlug: "riyadh-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-abu-dhabi", "dammam-to-dubai", "riyadh-to-doha"],
    faqs: [
      {
        question: "How long does Riyadh to Dubai take by road?",
        answer:
          "Usually eleven to thirteen hours of driving, plus border time, which can be short or long depending on the day.",
      },
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "Can we stop overnight on the way?",
        answer: "Yes. Tell us when you book and we will plan the trip over two days.",
      },
      {
        question: "How do I get a Riyadh to Dubai price?",
        answer:
          "Send your Riyadh address, your Dubai address, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-abu-dhabi",
    from: "Riyadh",
    to: "Abu Dhabi",
    distance: "Roughly 900 to 1,000 km",
    duration: "About 10 to 11 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Riyadh to Abu Dhabi through Al Batha and Ghuwaifat, planned as a long day with stops. Border time is extra.",
    h1: "Riyadh to Abu Dhabi Taxi",
    heroDescription:
      "A private car from Riyadh to Abu Dhabi by road, across the Saudi–UAE border.",
    intro:
      "Abu Dhabi is the first major UAE city after the border, so it is a little closer than Dubai: roughly 900 to 1,000 km from Riyadh. The road runs through Al Ahsa to the Al Batha crossing, then east along the coast of Abu Dhabi emirate.",
    sections: [
      {
        heading: "Crossing into the UAE",
        paragraphs: [
          "You leave Saudi Arabia at Al Batha and enter the UAE at Ghuwaifat. After the border, the road to Abu Dhabi is a few hours along the coast. Border waits are hard to predict, so treat any arrival time as an estimate.",
        ],
        cta: true,
      },
      {
        heading: "Who takes this route",
        paragraphs: [
          "Families visiting relatives, workers moving between the two capitals, and travellers who want to see the coast from the road. If you have a lot of luggage or a large group, tell us so we send the right vehicle. See [the fleet](/fleet).",
        ],
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right UAE entry permission for their nationality. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["riyadh"],
    airportSlug: "riyadh-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-dubai", "riyadh-to-doha", "riyadh-to-muscat"],
    faqs: [
      {
        question: "Is Abu Dhabi closer than Dubai from Riyadh?",
        answer: "Yes, by a little over an hour on the road. Border time is the same.",
      },
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Riyadh to Abu Dhabi price?",
        answer:
          "Send both addresses, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-doha",
    from: "Riyadh",
    to: "Doha",
    distance: "Roughly 550 to 600 km",
    duration: "About 6 to 7 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Riyadh to Doha through the Salwa and Abu Samra crossing, door to door. Border time is extra.",
    h1: "Riyadh to Doha Taxi",
    heroDescription:
      "A private car from Riyadh to Doha by road, across the Saudi–Qatar border at Salwa.",
    intro:
      "Qatar's only land border is with Saudi Arabia, so every road trip from Riyadh to Doha crosses at Salwa on the Saudi side and Abu Samra on the Qatari side. The drive is roughly 550 to 600 km through Al Ahsa, then about an hour and a half from the border into Doha.",
    sections: [
      {
        heading: "The Salwa crossing",
        paragraphs: [
          "Salwa is busy at weekends, during school holidays and around big events in Qatar. Waiting time can range from a short stop to several hours. If you need to be in Doha at a fixed time, leave a generous margin.",
        ],
        cta: true,
      },
      {
        heading: "Planning the journey",
        paragraphs: [
          "Allow six to seven hours of driving plus the border. A morning start usually gets you to Doha in the evening. We plan stops in Al Ahsa or along the way. Give us the exact Doha address and, for hotels, the name of the property.",
        ],
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right entry permission for Qatar. Requirements depend on nationality and residency, so check with the official Qatari authorities. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["riyadh"],
    airportSlug: "riyadh-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["dammam-to-doha", "riyadh-to-bahrain", "riyadh-to-dubai"],
    faqs: [
      {
        question: "How long is the border wait at Salwa?",
        answer:
          "It varies from short to several hours. Weekends, holidays and big events in Qatar are the busiest times.",
      },
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Riyadh to Doha price?",
        answer:
          "Send both addresses, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-bahrain",
    from: "Riyadh",
    to: "Bahrain",
    distance: "Roughly 450 to 500 km",
    duration: "About 5 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Riyadh to Bahrain over the King Fahd Causeway, about five hours plus the border, door to door.",
    h1: "Riyadh to Bahrain Taxi",
    heroDescription:
      "A private car from Riyadh to Manama and anywhere in Bahrain, across the King Fahd Causeway.",
    intro:
      "Bahrain is the closest GCC country to Riyadh by road. You drive about four hours east to Al Khobar, then cross the King Fahd Causeway, a road of about 25 km over the sea with immigration and customs on an island in the middle. From there it is a short drive to Manama.",
    sections: [
      {
        heading: "On the causeway",
        paragraphs: [
          "Both countries' border controls are on the causeway's middle island. Waiting time depends on the day: Thursday evenings, Fridays and public holidays are the busiest, and quiet weekday mornings are usually the easiest. Vehicles pay a toll on the causeway, and we will tell you how it is handled when we quote.",
        ],
        cta: true,
      },
      {
        heading: "Planning the time",
        paragraphs: [
          "Allow about five hours of driving plus the border. If you have a flight from Bahrain International Airport, tell us the departure time and we will work back from it with a margin for the causeway.",
        ],
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right entry permission for Bahrain. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["riyadh", "al-khobar"],
    airportSlug: "riyadh-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["dammam-to-bahrain", "riyadh-to-dammam", "riyadh-to-doha"],
    faqs: [
      {
        question: "Can you take me to Bahrain Airport?",
        answer:
          "Yes. Send your flight time and we will plan the pickup with a margin for the causeway.",
      },
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Riyadh to Bahrain price?",
        answer:
          "Send both addresses, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-kuwait",
    from: "Riyadh",
    to: "Kuwait",
    distance: "Roughly 600 to 700 km",
    duration: "About 6.5 to 7.5 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Riyadh to Kuwait City by road, planned with stops. Border time is extra.",
    h1: "Riyadh to Kuwait Taxi",
    heroDescription:
      "A private car from Riyadh to Kuwait City by road, across the Saudi–Kuwait border.",
    intro:
      "Kuwait City is roughly 600 to 700 km north-east of Riyadh, depending on the road and crossing used. Most travellers go via the Eastern Province and the coastal crossing at Al Khafji and Al Nuwaiseeb, then north into Kuwait City.",
    sections: [
      {
        heading: "Crossing into Kuwait",
        paragraphs: [
          "The coastal crossing is Al Khafji on the Saudi side and Al Nuwaiseeb on the Kuwaiti side. There is also an inland crossing. We will agree the route with you when you book. Waiting times are longest at weekends and holidays.",
        ],
        cta: true,
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right entry permission for Kuwait. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["riyadh"],
    airportSlug: "riyadh-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["dammam-to-kuwait", "riyadh-to-bahrain"],
    faqs: [
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Riyadh to Kuwait price?",
        answer:
          "Send both addresses, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "riyadh-to-muscat",
    from: "Riyadh",
    to: "Muscat",
    distance: "Roughly 1,400 to 1,600 km",
    duration: "A full day or more, plus border time",
    metaDescription:
      "Private long-distance taxi from Riyadh to Muscat, Oman, by the Empty Quarter road or through the UAE. Planned in detail with you before you travel.",
    h1: "Riyadh to Muscat Taxi",
    heroDescription:
      "A private long-distance car from Riyadh to Muscat, Oman, planned with you in detail.",
    intro:
      "Riyadh to Muscat is the longest cross-border journey we arrange. There are two ways to drive it: the direct road across the Empty Quarter (Rub' al Khali) to the Saudi–Oman border, or the older route through the UAE, which means crossing two borders. Either way it is well over a full day's drive, so we plan it with you in detail.",
    sections: [
      {
        heading: "Two possible routes",
        paragraphs: [
          "The Empty Quarter road gives a direct Saudi–Oman crossing and avoids the UAE, but it runs through very remote desert. The route through the UAE passes more towns and services, but you need entry permission for both the UAE and Oman. We will discuss which suits your group, documents and timing.",
        ],
        cta: true,
      },
      {
        heading: "Planning a two-day trip",
        paragraphs: [
          "Most travellers break this journey with an overnight stop. Tell us your preferences and we will plan the stages, rest stops and fuel before you set off.",
        ],
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right entry permission for Oman, and for the UAE too if you go that way. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["riyadh"],
    airportSlug: "riyadh-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-abu-dhabi", "riyadh-to-dubai"],
    faqs: [
      {
        question: "Which way do you drive to Muscat?",
        answer:
          "Either the Empty Quarter road or through the UAE. We agree the route with you when you book, based on your documents and plans.",
      },
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Riyadh to Muscat price?",
        answer:
          "Send both addresses, the date, the group size, the passengers' nationalities and your preferred route. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "dammam-to-bahrain",
    from: "Dammam",
    to: "Bahrain",
    distance: "Roughly 70 to 90 km",
    duration: "About 1 to 1.5 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Dammam or Al Khobar to Bahrain over the King Fahd Causeway, door to door. Border time is extra.",
    h1: "Dammam to Bahrain Taxi",
    heroDescription:
      "A private car from Dammam, Al Khobar or Dhahran to anywhere in Bahrain, over the King Fahd Causeway.",
    intro:
      "Dammam to Bahrain is the shortest cross-border trip in the Gulf: under an hour and a half of driving from Dammam, less from Al Khobar. The crossing is the King Fahd Causeway, and the time you spend at its border posts can be longer than the drive itself.",
    sections: [
      {
        heading: "Timing the causeway",
        paragraphs: [
          "Both countries' immigration and customs are on the causeway's middle island. Thursday evenings, Fridays and public holidays are the busiest, and queues build up in the late afternoon heading into Bahrain at weekends. If you have a fixed time in Bahrain, such as a flight or a meeting, leave a wide margin.",
        ],
        cta: true,
      },
      {
        heading: "Pickups across the Eastern Province",
        paragraphs: [
          "We pick up in Dammam, Al Khobar, Dhahran and from King Fahd International Airport. If you land at DMM and want to go straight to Bahrain, tell us when you book. See [Dammam Airport taxi](/airports/dammam-airport).",
        ],
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right entry permission for Bahrain. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["dammam", "al-khobar"],
    airportSlug: "dammam-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "airport-transfers"],
    relatedRouteSlugs: ["riyadh-to-bahrain", "dammam-to-doha", "dammam-to-kuwait"],
    faqs: [
      {
        question: "When is the causeway quietest?",
        answer:
          "Usually weekday mornings. Thursday evenings, Fridays and public holidays are the busiest.",
      },
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Dammam to Bahrain price?",
        answer:
          "Send both addresses, the date and time, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "dammam-to-doha",
    from: "Dammam",
    to: "Doha",
    distance: "Roughly 380 to 420 km",
    duration: "About 4 to 5 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Dammam or Al Khobar to Doha through the Salwa crossing, door to door. Border time is extra.",
    h1: "Dammam to Doha Taxi",
    heroDescription:
      "A private car from the Eastern Province to Doha, across the Saudi–Qatar border at Salwa.",
    intro:
      "From Dammam, Doha is roughly 400 km by road: south through Al Ahsa to the Salwa crossing, then into Qatar at Abu Samra and on to the capital. It is one of the most practical cross-border trips from the Eastern Province.",
    sections: [
      {
        heading: "The journey",
        paragraphs: [
          "Allow four to five hours of driving plus the border. Weekends, school holidays and major events in Qatar make Salwa busier. If you have a flight or event in Doha, tell us and we will leave a margin.",
        ],
        cta: true,
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right entry permission for Qatar. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["dammam", "al-khobar"],
    airportSlug: "dammam-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-doha", "dammam-to-bahrain", "dammam-to-dubai"],
    faqs: [
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Dammam to Doha price?",
        answer:
          "Send both addresses, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "dammam-to-kuwait",
    from: "Dammam",
    to: "Kuwait",
    distance: "Roughly 400 to 450 km",
    duration: "About 4.5 to 5 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Dammam to Kuwait City through the Al Khafji and Al Nuwaiseeb crossing. Border time is extra.",
    h1: "Dammam to Kuwait Taxi",
    heroDescription:
      "A private car from the Eastern Province north along the coast to Kuwait City.",
    intro:
      "From Dammam, the road to Kuwait runs north along the Gulf coast past Jubail to the border at Al Khafji, where you enter Kuwait at Al Nuwaiseeb. From there it is a little over an hour to Kuwait City.",
    sections: [
      {
        heading: "The coastal route",
        paragraphs: [
          "Allow four and a half to five hours of driving plus the border. If you are being collected from Jubail rather than Dammam, tell us, because it shortens the trip.",
        ],
        cta: true,
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right entry permission for Kuwait. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["dammam", "jubail"],
    airportSlug: "dammam-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-kuwait", "dammam-to-bahrain"],
    faqs: [
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Dammam to Kuwait price?",
        answer:
          "Send both addresses, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
  {
    slug: "dammam-to-dubai",
    from: "Dammam",
    to: "Dubai",
    distance: "Roughly 850 to 950 km",
    duration: "About 9 to 11 hours plus border time",
    metaDescription:
      "Private cross-border taxi from Dammam or Al Khobar to Dubai through the Al Batha and Ghuwaifat crossing. A long day; border time is extra.",
    h1: "Dammam to Dubai Taxi",
    heroDescription:
      "A private car from the Eastern Province to Dubai, across the Saudi–UAE border.",
    intro:
      "From Dammam, the road to Dubai runs south through Al Ahsa to the Al Batha border, then east along the UAE coast through Abu Dhabi emirate. It is a long day, roughly 850 to 950 km, but a direct one with no change of vehicle.",
    sections: [
      {
        heading: "Planning the day",
        paragraphs: [
          "Allow nine to eleven hours of driving plus the border. We plan an early start and stops for rest and prayer. Give us the exact Dubai address so the last part of the journey is quick.",
        ],
        cta: true,
      },
      {
        heading: "Documents",
        paragraphs: [
          "Everyone needs a valid passport and the right UAE entry permission. Residents of Saudi Arabia need a valid exit and re-entry visa. See [GCC cross-border transfers](/services/gcc-cross-border-transfers).",
        ],
      },
    ],
    locationSlugs: ["dammam", "al-khobar"],
    airportSlug: "dammam-airport",
    serviceSlugs: ["gcc-cross-border-transfers", "intercity-transfers"],
    relatedRouteSlugs: ["riyadh-to-dubai", "dammam-to-doha"],
    faqs: [
      { question: "What documents do I need?", answer: docsAnswer },
      {
        question: "How do I get a Dammam to Dubai price?",
        answer:
          "Send both addresses, the date, the group size and the passengers' nationalities. We confirm the vehicle and the price before you travel.",
      },
    ],
  },
];

export const gccRouteNotes: Record<string, { goodFor: string; planFor: string }> = {
  "riyadh-to-dubai": {
    goodFor: "Families and groups with luggage who prefer one car to two airports.",
    planFor: "A very long day and waiting time at Al Batha.",
  },
  "riyadh-to-abu-dhabi": {
    goodFor: "Travel between the two capitals by road.",
    planFor: "A long day and UAE entry documents.",
  },
  "riyadh-to-doha": {
    goodFor: "Family visits and events in Qatar.",
    planFor: "Queues at Salwa at weekends and during big events.",
  },
  "riyadh-to-bahrain": {
    goodFor: "Weekend trips and flights from Bahrain.",
    planFor: "Causeway queues on Thursday evenings and Fridays.",
  },
  "riyadh-to-kuwait": {
    goodFor: "Family visits and work travel to Kuwait.",
    planFor: "Border waits at weekends and holidays.",
  },
  "riyadh-to-muscat": {
    goodFor: "Travellers who want to go overland to Oman.",
    planFor: "Choosing a route and an overnight stop.",
  },
  "dammam-to-bahrain": {
    goodFor: "Short trips to Bahrain from the Eastern Province.",
    planFor: "Causeway timing, which can take longer than the drive.",
  },
  "dammam-to-doha": {
    goodFor: "The quickest road trip to Qatar from Saudi Arabia.",
    planFor: "Weekend and event queues at Salwa.",
  },
  "dammam-to-kuwait": {
    goodFor: "Coastal road trips to Kuwait City.",
    planFor: "Border waits at Al Khafji.",
  },
  "dammam-to-dubai": {
    goodFor: "Families moving between the Eastern Province and Dubai.",
    planFor: "A long day and the Al Batha crossing.",
  },
};

export const gccRouteCtaLines: Record<string, string> = Object.fromEntries(
  gccRoutePages.map((route) => [
    `routes/${route.slug}`,
    `Send your pickup, your ${route.to} address, the date, the group size and everyone's nationality, and we will confirm the car and the price.`,
  ]),
);
