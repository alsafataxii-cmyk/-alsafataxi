import type { ContentSection, Faq } from "@/lib/content/types";

// Hand-written depth for the Saudi-to-GCC cross-border routes. Border rules,
// visas and procedures change, so the copy tells travellers to check the
// official authorities rather than stating requirements as fixed facts.
export const gccRouteExtras: Record<string, { sections: ContentSection[]; faqs: Faq[] }> = {
  "riyadh-to-dubai": {
    sections: [
      {
        heading: "What to keep in the cabin",
        paragraphs: [
          "At the border you may be asked to step out, show passports and have the luggage checked. Keep everyone's passport, residency card and any printed permits in one folder in the cabin, not in a suitcase in the boot. Children need their own passports. Medicines should be in their original packaging, with a prescription for anything that is controlled, because rules on some medicines differ between Saudi Arabia and the UAE.",
        ],
        bullets: [
          "Passports and residency cards for every passenger",
          "Exit and re-entry visa for Saudi residents",
          "Hotel booking or host's address in Dubai",
          "Water, snacks and a phone charger for the queue",
        ],
      },
      {
        heading: "Arriving in Dubai at the end of a long day",
        paragraphs: [
          "After the border, the road to Dubai runs for several hours through Abu Dhabi emirate, and evening traffic into Dubai itself can be heavy. If you want to stop overnight in Abu Dhabi and continue in the morning, that is often the more comfortable option for families. See [Riyadh to Abu Dhabi](/routes/riyadh-to-abu-dhabi).",
          "For the return, we drive from Dubai back to Riyadh too. Book both directions together or separately.",
        ],
        cta: true,
      },
    ],
    faqs: [
      {
        question: "Do you also drive from Dubai back to Riyadh?",
        answer:
          "Yes. We run these trips as Saudi-to-GCC journeys and back. Send your Dubai address, the date and the group details.",
      },
      {
        question: "Is it better to drive or fly from Riyadh to Dubai?",
        answer:
          "Flying is much faster for a small group with little luggage. Driving suits large families, people moving belongings and anyone who wants one vehicle door to door.",
      },
      {
        question: "Do you offer taxis inside Dubai?",
        answer:
          "No. We provide the cross-border journey from Saudi Arabia and the return, not local taxi service within the UAE.",
      },
    ],
  },

  "riyadh-to-abu-dhabi": {
    sections: [
      {
        heading: "Al Ruwais, Madinat Zayed and the western region",
        paragraphs: [
          "Not everyone going to Abu Dhabi emirate is heading for the capital. The western region, with towns such as Al Ruwais and Madinat Zayed, is much closer to the border, and many engineers and oil-and-gas workers travel there. If your destination is in the west, tell us, because it can take hours off the journey compared with Abu Dhabi city.",
        ],
      },
      {
        heading: "Timing the border",
        paragraphs: [
          "The Al Batha crossing is usually busiest at the start and end of weekends, around public holidays and at the beginning and end of school holidays in either country. A mid-week departure is usually smoother. If you have a fixed appointment or flight in Abu Dhabi, plan to arrive the evening before rather than on the day.",
        ],
        cta: true,
      },
    ],
    faqs: [
      {
        question: "Can you drop us at Abu Dhabi Airport?",
        answer:
          "Yes. Send your flight time and we will plan the departure with a wide margin for the border.",
      },
      {
        question: "Can we stop overnight in Al Ahsa on the way?",
        answer: "Yes. Tell us when you book and we will plan the trip over two days.",
      },
      {
        question: "Do you drive from Abu Dhabi back to Riyadh?",
        answer: "Yes. Send your Abu Dhabi address, the date and the group details.",
      },
    ],
  },

  "riyadh-to-doha": {
    sections: [
      {
        heading: "Travelling for a match, concert or event",
        paragraphs: [
          "Doha hosts major sports and cultural events through the year, and many fans from Riyadh go by road. On event weekends the Salwa crossing can be at its busiest, and Qatar sometimes introduces special entry arrangements for big tournaments. Check the official Qatari guidance for your event before you travel, and plan to reach Doha the day before if the start time is fixed.",
        ],
        cta: true,
      },
      {
        heading: "Al Ahsa as a halfway stop",
        paragraphs: [
          "The road passes through Al Ahsa, one of the world's largest oases, around the halfway point. It is the natural place for a meal and a prayer stop, and for a longer break if you are travelling with children. If you want to see more of it, such as the old souq in Hofuf, tell us and we will build in the time.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you drive from Doha back to Riyadh?",
        answer: "Yes. Send your Doha address, the date and the group details, and we will plan the return.",
      },
      {
        question: "Can you take us to Hamad International Airport?",
        answer:
          "Yes. Send your flight time and we will plan the departure with a wide margin for the Salwa crossing.",
      },
      {
        question: "Do you offer taxis around Doha?",
        answer:
          "No. We provide the cross-border journey from Saudi Arabia and the return, not local service inside Qatar.",
      },
    ],
  },

  "riyadh-to-bahrain": {
    sections: [
      {
        heading: "A weekend in Bahrain",
        paragraphs: [
          "Bahrain is a popular weekend break from Riyadh, which is exactly why the causeway is busiest on Thursday evenings and Fridays. Leaving Riyadh early on a Thursday, before the evening rush, or travelling on a weekday makes a big difference. Coming back on Saturday evening also tends to be busy, so if you have work on Sunday, consider an earlier return.",
        ],
        cta: true,
      },
      {
        heading: "Stopping in Al Khobar",
        paragraphs: [
          "The road reaches Al Khobar about an hour before the causeway, and many travellers stop there for food or to collect a friend. If you want a longer stop, or to stay a night in the Eastern Province before crossing, tell us. See [Al Khobar taxi service](/locations/al-khobar).",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best day to cross the causeway?",
        answer:
          "Weekday mornings are usually the quietest. Thursday evenings, Fridays and public holidays are the busiest.",
      },
      {
        question: "Do you drive from Bahrain back to Riyadh?",
        answer: "Yes. Send your Bahrain address, the date and the group details, and we will plan the return.",
      },
      {
        question: "Do you offer taxis inside Bahrain?",
        answer:
          "No. We provide the journey from Saudi Arabia across the causeway and back, not local service in Bahrain.",
      },
    ],
  },

  "riyadh-to-kuwait": {
    sections: [
      {
        heading: "Choosing the crossing",
        paragraphs: [
          "The coastal crossing at Al Khafji is the usual choice when you go through the Eastern Province. The inland crossing, further west, can be more direct from Riyadh depending on where you are going in Kuwait. Waiting times at each vary by day. We agree the route with you when you book, and can adjust it on the day if one crossing is known to be very busy.",
        ],
        cta: true,
      },
      {
        heading: "Planning the day",
        paragraphs: [
          "With six and a half to seven and a half hours of driving plus the border, a morning start brings you into Kuwait City in the late afternoon or evening. We plan rest and prayer stops along the way. Give us the exact address in Kuwait, including the area and block number, which Kuwaiti addresses use.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does Riyadh to Kuwait take by road?",
        answer: "Usually six and a half to seven and a half hours of driving, plus border time.",
      },
      {
        question: "Do you drive from Kuwait back to Riyadh?",
        answer: "Yes. Send your Kuwait address, the date and the group details, and we will plan the return.",
      },
      {
        question: "Can you take us to Kuwait International Airport?",
        answer: "Yes. Send your flight time and we will plan the departure with a margin for the border.",
      },
    ],
  },

  "riyadh-to-muscat": {
    sections: [
      {
        heading: "Crossing the Empty Quarter",
        paragraphs: [
          "The direct road to Oman crosses one of the largest sand deserts in the world. Services are few and far between, mobile signal can drop for long stretches and the heat in summer is extreme. We only plan this route with full fuel, water and a clear timetable, and we prefer to drive it in daylight. On the Omani side, the road continues through the interior towards Ibri and on to Muscat.",
        ],
        cta: true,
      },
      {
        heading: "Through the UAE instead",
        paragraphs: [
          "The alternative goes through the Al Batha crossing into the UAE and then on to one of the UAE–Oman crossings. It has more towns, fuel stations and places to stay, but means two border crossings and entry permission for both countries. Travellers who already have UAE entry, or who want to stop a night in Abu Dhabi or Dubai, often prefer it.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does Riyadh to Muscat take?",
        answer:
          "Well over a full day of driving by either route, plus border time. Most travellers break it with an overnight stop.",
      },
      {
        question: "Do you drive from Muscat back to Riyadh?",
        answer: "Yes. We plan the return in the same detail as the outbound trip.",
      },
      {
        question: "Do I need a UAE visa to drive to Oman?",
        answer:
          "Only if you take the route through the UAE. The Empty Quarter road crosses directly from Saudi Arabia into Oman.",
      },
    ],
  },

  "dammam-to-bahrain": {
    sections: [
      {
        heading: "Daily and weekly commuters",
        paragraphs: [
          "Some people cross the causeway every week, or even every day, for work, family or study. If you travel regularly, tell us your pattern and we can plan recurring pickups at times that avoid the worst queues. Regular travellers should also check whether either country's authorities currently offer any pre-registration or fast-track options that could shorten the wait.",
        ],
      },
      {
        heading: "Catching a flight from Bahrain",
        paragraphs: [
          "Some Eastern Province residents fly from Bahrain International Airport. The drive is short, but the causeway is not predictable, so we suggest leaving much earlier than the distance alone suggests, especially on a Thursday or Friday. Send your flight time and we will suggest a pickup. For flights from Dammam instead, see [Dammam Airport taxi](/airports/dammam-airport).",
        ],
        cta: true,
      },
    ],
    faqs: [
      {
        question: "How long does Dammam to Bahrain take?",
        answer:
          "About an hour to an hour and a half of driving, plus causeway time, which can be quick or can take much longer.",
      },
      {
        question: "Can you pick up from Al Khobar or Dhahran?",
        answer: "Yes. Al Khobar is the closest pickup to the causeway, so the trip is shorter.",
      },
      {
        question: "Do you drive from Bahrain back to Dammam?",
        answer: "Yes. Send your Bahrain address, the date and the group details, and we will plan the return.",
      },
    ],
  },

  "dammam-to-doha": {
    sections: [
      {
        heading: "Through Al Ahsa to the border",
        paragraphs: [
          "From Dammam the road runs south to Al Ahsa and then on to the Salwa crossing near the Qatari peninsula. It is a straightforward drive, and Hofuf in Al Ahsa is a good place for a break on the way. After the border, the road into Doha takes a little over an hour, longer in evening traffic.",
        ],
        cta: true,
      },
      {
        heading: "Weekend and family visits",
        paragraphs: [
          "Many families in the Eastern Province have relatives in Qatar and make this trip often. Leaving early on a weekday is usually smoother than joining the weekend rush to Salwa. If you are carrying gifts or a lot of luggage, tell us so we send a vehicle with room for it, and be ready for luggage to be checked at the border.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does Dammam to Doha take?",
        answer: "Usually four to five hours of driving, plus border time at Salwa.",
      },
      {
        question: "Do you drive from Doha back to Dammam?",
        answer: "Yes. Send your Doha address, the date and the group details, and we will plan the return.",
      },
      {
        question: "Can you take us to Hamad International Airport?",
        answer: "Yes. Send your flight time and we will plan the departure with a margin for the border.",
      },
    ],
  },

  "dammam-to-kuwait": {
    sections: [
      {
        heading: "Pickups in Jubail and along the coast",
        paragraphs: [
          "The road north passes Jubail and its industrial city, and a lot of travellers on this route are workers based there. A Jubail pickup saves about an hour compared with Dammam. If you are being collected from a company camp or compound, send the gate details and a contact number so the driver can get in.",
        ],
        cta: true,
      },
      {
        heading: "At the Al Khafji crossing",
        paragraphs: [
          "Queues at the crossing are longest at weekends and holidays. Have passports and residency cards ready before you reach the border post. After entering Kuwait at Al Nuwaiseeb, the road runs north to Kuwait City. Give us the full address including area and block number.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does Dammam to Kuwait take?",
        answer: "Usually four and a half to five hours of driving, plus border time.",
      },
      {
        question: "Can you pick us up in Jubail instead of Dammam?",
        answer: "Yes. Send the address, and gate details if it is a company site.",
      },
      {
        question: "Do you drive from Kuwait back to Dammam?",
        answer: "Yes. Send your Kuwait address, the date and the group details, and we will plan the return.",
      },
    ],
  },

  "dammam-to-dubai": {
    sections: [
      {
        heading: "Shorter than from Riyadh, still a full day",
        paragraphs: [
          "Starting from the Eastern Province saves a few hours compared with Riyadh, but Dubai is still a long day by road. An early start usually gets you to the Al Batha crossing by midday and into Dubai by the evening. For families, an overnight stop in Abu Dhabi can make the second half much easier.",
        ],
        cta: true,
      },
      {
        heading: "Moving to or from the UAE",
        paragraphs: [
          "People relocating between the Eastern Province and Dubai often drive so they can bring more belongings than an airline allows. Tell us what you are carrying. Be ready for customs checks at the border, and keep a simple list of what is in each box. See [the fleet](/fleet) for vehicles with more luggage space.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does Dammam to Dubai take?",
        answer: "Usually nine to eleven hours of driving, plus border time at Al Batha.",
      },
      {
        question: "Can we stop overnight in Abu Dhabi?",
        answer: "Yes. Tell us when you book and we will plan the trip over two days.",
      },
      {
        question: "Do you drive from Dubai back to Dammam?",
        answer: "Yes. Send your Dubai address, the date and the group details, and we will plan the return.",
      },
    ],
  },
};
