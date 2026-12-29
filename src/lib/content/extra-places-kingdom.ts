import type { ContentSection, Faq } from "@/lib/content/types";

// Hand-written depth for the city pages outside the Makkah, Madinah, Jeddah
// and Taif cluster. Each entry is specific to its city. Opening hours, events
// and site rules change, so the copy points visitors to official sources.
export const kingdomPlaceExtras: Record<string, { sections: ContentSection[]; faqs: Faq[] }> = {
  riyadh: {
    sections: [
      {
        heading: "King Khalid Airport: check your terminal",
        paragraphs: [
          "King Khalid International has several terminals, and airlines do not all use the same one. The terminals are far enough apart that being dropped at the wrong one costs real time. When you book a departure, send your airline and flight number and we will take you to the right door. For arrivals, tell us if you are on a connecting flight that could change terminal. See [Riyadh Airport taxi](/airports/riyadh-airport).",
        ],
      },
      {
        heading: "Events, exhibitions and seasonal traffic",
        paragraphs: [
          "Riyadh hosts large exhibitions, conferences, concerts and seasonal entertainment zones through much of the year. On big event nights, the roads around the venues and the exits from them can be very slow, and drop-off points are often moved. If you are going to an event, send us the venue and the gate on your ticket, and agree a pickup point a short walk away from the crowds rather than at the main entrance.",
        ],
        cta: true,
      },
      {
        heading: "Combining the car with the Riyadh Metro",
        paragraphs: [
          "Riyadh now has a metro network, and some visitors use it for part of their journey. A private car still makes sense for the airport with luggage, for addresses away from the stations, for families, and late at night. If you only need a ride to or from a station, tell us which one and we will meet you at the nearest practical spot.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you collect me from an event or exhibition in Riyadh?",
        answer:
          "Yes. Send the venue, the expected finish time and a pickup point away from the main entrance, and we will confirm the plan.",
      },
      {
        question: "Can you meet me at a specific terminal at King Khalid Airport?",
        answer: "Yes. Send your airline and flight number and we will meet you at the right terminal.",
      },
    ],
  },

  dammam: {
    sections: [
      {
        heading: "A day trip to Al Ahsa",
        paragraphs: [
          "Al Ahsa, a vast date-palm oasis inland from Dammam, is a UNESCO World Heritage Site and one of the best day trips in the Eastern Province. Visitors go for the old souq in Hofuf, the historic forts and mosques, and the caves at Jabal Al-Qarah. The drive is usually under two hours each way. Book a driver for the day so you are not looking for a ride back in the evening, and check site opening times before you go.",
        ],
        cta: true,
      },
      {
        heading: "The train station and the corniche",
        paragraphs: [
          "Dammam has a passenger rail station with trains to Riyadh. If you arrive by train, tell us the arrival time and we will meet you at the station. The Dammam corniche along the Gulf is popular in the evenings, especially at weekends, when parking and drop-offs nearby can be busy.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take us from Dammam to Al Ahsa and back in a day?",
        answer:
          "Yes. Book a driver for the day and tell us which places you want to see, and we will plan the timing.",
      },
      {
        question: "Can you meet me at Dammam train station?",
        answer: "Yes. Send your train's arrival time and your destination, and we will plan the pickup.",
      },
    ],
  },

  "al-khobar": {
    sections: [
      {
        heading: "The Corniche, Ithra and Half Moon Bay",
        paragraphs: [
          "Al Khobar's corniche is the city's evening meeting place, lined with cafes and parks. In nearby Dhahran, Ithra, the King Abdulaziz Center for World Culture, hosts exhibitions, a library, a cinema and performances, and is worth a visit for its architecture alone. South of the city, Half Moon Bay has beaches and resorts that fill up on weekends and holidays. Check Ithra's programme and opening hours before you go, and agree a return pickup in advance for Half Moon Bay, where finding a ride back can be slow.",
        ],
        cta: true,
      },
      {
        heading: "Staying in Al Khobar and flying from Bahrain",
        paragraphs: [
          "Because Al Khobar is so close to the causeway, some travellers fly from Bahrain International Airport instead of Dammam. The drive is short, but the border is not predictable, so leave a wide margin, especially on Thursdays and Fridays. Tell us your flight time and we will suggest a pickup.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take us to Half Moon Bay and pick us up later?",
        answer: "Yes. Book a return trip and tell us the time you want to leave the beach.",
      },
      {
        question: "Can you drive me from Al Khobar to Bahrain Airport?",
        answer:
          "Yes. Send your flight time and we will plan the pickup with a margin for the causeway. You need the right entry permission for Bahrain.",
      },
    ],
  },

  yanbu: {
    sections: [
      {
        heading: "Visiting in the cooler months",
        paragraphs: [
          "Yanbu is hot and humid in summer, and most leisure visitors come between autumn and spring, when the coast is pleasant and seasonal events, including a flower festival in the industrial city, draw families from across the region. Event days bring heavier traffic around the venues, so tell us if you are going to one and we will plan the pickup point.",
        ],
      },
      {
        heading: "Commuting to the industrial city",
        paragraphs: [
          "Engineers, contractors and visitors to Yanbu Industrial City often need the same trip every day for a week or more, from a hotel in town to a company site. We can arrange regular pickups at fixed times. Send the site name and gate, the shift times and whether the driver needs to be registered at security in advance. See [business transportation](/services/business-transportation).",
        ],
        cta: true,
      },
    ],
    faqs: [
      {
        question: "Can you arrange a daily pickup to Yanbu Industrial City?",
        answer:
          "Yes. Send the site, the gate, your shift times and the dates, and we will confirm a regular pickup.",
      },
      {
        question: "Do you drive from Yanbu to Jeddah Airport?",
        answer:
          "Yes. It is roughly three and a half hours. Send your flight time and we will work back to a pickup.",
      },
    ],
  },

  alula: {
    sections: [
      {
        heading: "Evenings, stargazing and the dark",
        paragraphs: [
          "AlUla's clear desert skies make stargazing and evening experiences popular, and many dinners and events take place outside the town after dark. The roads out to the canyons and resorts have little lighting and few landmarks, so agree your return pickup before you go out and keep the driver's number on your phone. If an event runs late, message the driver rather than waiting at the road.",
        ],
      },
      {
        heading: "When to visit",
        paragraphs: [
          "The cooler months from autumn to spring are AlUla's busy season, with festivals, concerts and the best weather for walking around the sites. Hotels, tours and transfers book up early then, so arrange your car as soon as your dates are fixed. Summer is quieter but very hot in the middle of the day, so plan visits for the early morning and late afternoon.",
        ],
        cta: true,
      },
    ],
    faqs: [
      {
        question: "Can you collect us after an evening event in AlUla?",
        answer:
          "Yes. Tell us the venue and the expected finish time and we will agree a pickup point in advance.",
      },
      {
        question: "How far is AlUla Airport from the town?",
        answer:
          "It is some distance outside the town, and further from many resorts. Send your accommodation and flight and we will tell you how long to allow.",
      },
    ],
  },

  tabuk: {
    sections: [
      {
        heading: "The Gulf of Aqaba coast",
        paragraphs: [
          "West of Tabuk, the coast of the Gulf of Aqaba and the northern Red Sea has clear water, quiet beaches and the towns of Haql and Duba. It is a long drive across mountains and desert, so it suits a full day with a driver or an overnight stay rather than a quick trip. Tell us where you want to go and we will plan the time, fuel and stops.",
        ],
        cta: true,
      },
      {
        heading: "Winter in the mountains",
        paragraphs: [
          "Tabuk is one of the coolest parts of the Kingdom in winter. Nights can be cold, and on the highest ground, such as Jabal Al-Lawz, snow sometimes falls and attracts crowds of visitors. Roads to the high areas may be busy or restricted on those days, so check the conditions before you set off and dress warmly. We will tell you honestly if a trip is not practical.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take us from Tabuk to the coast at Haql or Duba?",
        answer:
          "Yes. It is a long drive, so we plan it as a full day or an overnight trip. Send your plans and we will quote for it.",
      },
      {
        question: "Can you drive us to see the snow near Tabuk?",
        answer:
          "When snow falls on the high ground, we can try. Roads may be crowded or closed, so we confirm on the day whether the trip is possible.",
      },
    ],
  },

  abha: {
    sections: [
      {
        heading: "Habala, the national park and the markets",
        paragraphs: [
          "Other trips from Abha include the hanging village of Habala, reached by cable car down a cliff face, the forests and viewpoints of the Asir National Park, and the busy markets of Khamis Mushait. The weekly markets in the region are lively and worth an early start. Check whether the cable car and park facilities are open on your date, because operating times change with the season and the weather.",
        ],
        cta: true,
      },
      {
        heading: "Summer bookings",
        paragraphs: [
          "Abha's summer season is its busiest time, when families from across the Kingdom come for the cooler air and festivals. Hotels, chalets and cars book up early, and the evening traffic up to Al Soudah and the viewpoints can be heavy. If you are visiting in summer, arrange your airport transfer and day trips as soon as your dates are fixed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take us to Habala?",
        answer:
          "Yes. Book a return trip or a driver who waits, and check that the cable car is running on your date.",
      },
      {
        question: "Do we need to book early for summer in Abha?",
        answer:
          "It helps. Summer is the busiest season, so send your dates as soon as you know them.",
      },
    ],
  },

  qassim: {
    sections: [
      {
        heading: "The date season in Buraidah",
        paragraphs: [
          "Buraidah's date market and festival in late summer are often described as among the largest in the world, with traders and visitors from across the Kingdom and the Gulf. The market is busiest early in the morning, when buying and auctions are in full swing. If you are going, leave early, tell us how much you might bring back so the car has the boot space, and agree a pickup point outside the busiest lanes.",
        ],
        cta: true,
      },
      {
        heading: "Unaizah's heritage and the train",
        paragraphs: [
          "Unaizah has a well-kept old quarter and heritage houses that make a good half-day trip from Buraidah. Qassim is also on the passenger railway between Riyadh and the north. If you arrive by train, tell us the time and we will meet you at the station and take you to Buraidah or Unaizah.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take us to the Buraidah date market early in the morning?",
        answer:
          "Yes. Tell us the time and whether you will be bringing dates back, and we will send a car with enough space.",
      },
      {
        question: "Can you meet me at the Qassim train station?",
        answer: "Yes. Send your train's arrival time and destination and we will plan the pickup.",
      },
      {
        question: "Can you collect us from Qassim Airport?",
        answer: "Yes. Send your flight number and destination and we will plan around your arrival.",
      },
    ],
  },

  hail: {
    sections: [
      {
        heading: "The second rock art site and the Nafud",
        paragraphs: [
          "The Rock Art in the Hail Region World Heritage Site has two parts: Jubbah, the better known, and the Shuwaymis area much further south, which is far more remote. Reaching some parts of Shuwaymis can involve rough tracks that an ordinary car may not manage, so ask us before you plan it and confirm visiting arrangements with the site first. On the way to Jubbah, the road passes the red dunes of the Nafud, and many visitors stop for photographs.",
        ],
      },
      {
        heading: "Rally season and busy weekends",
        paragraphs: [
          "Hail hosts motor-sport and desert rally events, which bring teams, fans and visitors to the city and fill hotels quickly. On those dates, book your airport transfer and hotel rides well in advance. If you are going to watch, tell us the viewing area and we will agree a pickup point away from the crowds.",
        ],
        cta: true,
      },
      {
        heading: "Long roads in every direction",
        paragraphs: [
          "Hail is a long way from every other major city: about three hours to Buraidah, four and a half to five to Madinah and six or more to Riyadh. For these drives we plan fuel, food and prayer stops before setting off. See [Qassim taxi service](/locations/qassim) and [Madinah taxi service](/locations/madinah).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take us to Shuwaymis?",
        answer:
          "Some of it may need a 4x4 on rough tracks. Ask us first and confirm visiting arrangements with the site, and we will tell you what is practical.",
      },
      {
        question: "Do you drive from Hail to Madinah?",
        answer: "Yes. It is roughly 440 km, usually four and a half to five hours, plus stops.",
      },
      {
        question: "Can you collect me from Hail Airport?",
        answer: "Yes. Send your flight number and destination and we will plan around your arrival.",
      },
    ],
  },

  jazan: {
    sections: [
      {
        heading: "Heat, humidity and the best time to travel",
        paragraphs: [
          "Jazan is hot and humid for much of the year, and the coolest, most comfortable months are in winter, when the city hosts festivals and the Farasan Islands are at their best. In summer, plan trips for the early morning or evening, carry water, and leave enough time at the port and airport so you are not waiting outside in the heat.",
        ],
      },
      {
        heading: "The mountains of Fifa and the green valleys",
        paragraphs: [
          "Inland from Jazan, the land rises quickly into green, terraced mountains such as Jabal Fifa, with coffee farms and villages on the slopes. The roads up are steep and narrow in places, and the trip is best as a full day with a driver who knows the area. Tell us where you want to go and we will tell you whether our vehicles can reach it and how long it will take.",
        ],
        cta: true,
      },
      {
        heading: "The Farasan ferry",
        paragraphs: [
          "The ferry to the Farasan Islands runs on a schedule, so check the current sailing times and booking rules before you travel. We take you to the port and collect you when you return. Send the sailing times when you book so the driver is there when you come off the boat.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you take us to Jabal Fifa?",
        answer:
          "Yes, for most of the main roads. Tell us the place you want to visit and we will confirm whether it is reachable and how long it takes.",
      },
      {
        question: "Can you collect us when we come back from the Farasan Islands?",
        answer: "Yes. Send your return sailing time and we will meet you at the port.",
      },
      {
        question: "Can you collect me from Jazan Airport?",
        answer: "Yes. Send your flight number and destination and we will plan around your arrival.",
      },
    ],
  },
};
