import type { ServicePage } from "@/lib/content/services";

export const gccServicePage: ServicePage = {
  slug: "gcc-cross-border-transfers",
  metaTitle: "GCC Cross-Border Taxi from Saudi Arabia",
  metaDescription:
    "Private cross-border taxi from Saudi Arabia to the UAE, Qatar, Bahrain, Kuwait and Oman: border crossings, documents, timing and how to book.",
  h1: "GCC Cross-Border Taxi from Saudi Arabia to the UAE, Qatar, Bahrain, Kuwait & Oman",
  heroDescription:
    "Private long-distance cars from Riyadh, Dammam and other Saudi cities across the border to Dubai, Abu Dhabi, Doha, Bahrain, Kuwait and Muscat.",
  intro:
    "A cross-border taxi takes you from your door in Saudi Arabia to your destination in a neighbouring Gulf country in one vehicle. It suits families with luggage, groups who would otherwise need several flights, and anyone who prefers the road to two airports. This page explains how the crossings work, what documents you need, and how we plan the time. Our cross-border service runs from Saudi Arabia into the GCC; tell us if you also need a return trip.",
  facts: [
    { label: "Countries", value: "UAE, Qatar, Bahrain, Kuwait and Oman" },
    { label: "Main starting cities", value: "Riyadh, Dammam and Al Khobar" },
    { label: "Border time", value: "Always extra and varies by day and season" },
  ],
  sections: [
    {
      heading: "Where we go",
      paragraphs: [
        "Each Gulf neighbour has its own crossing from Saudi Arabia, and the right starting city depends on where you are going.",
      ],
      subsections: [
        {
          heading: "Bahrain",
          paragraphs: [
            "Across the King Fahd Causeway from Al Khobar, the shortest crossing in the region. See [Dammam to Bahrain](/routes/dammam-to-bahrain) and [Riyadh to Bahrain](/routes/riyadh-to-bahrain).",
          ],
        },
        {
          heading: "Qatar",
          paragraphs: [
            "Through Salwa on the Saudi side and Abu Samra on the Qatari side. See [Dammam to Doha](/routes/dammam-to-doha) and [Riyadh to Doha](/routes/riyadh-to-doha).",
          ],
        },
        {
          heading: "United Arab Emirates",
          paragraphs: [
            "Through Al Batha on the Saudi side and Ghuwaifat on the UAE side. See [Riyadh to Dubai](/routes/riyadh-to-dubai), [Riyadh to Abu Dhabi](/routes/riyadh-to-abu-dhabi) and [Dammam to Dubai](/routes/dammam-to-dubai).",
          ],
        },
        {
          heading: "Kuwait",
          paragraphs: [
            "Most often along the coast through Al Khafji and Al Nuwaiseeb. See [Dammam to Kuwait](/routes/dammam-to-kuwait) and [Riyadh to Kuwait](/routes/riyadh-to-kuwait).",
          ],
        },
        {
          heading: "Oman",
          paragraphs: [
            "Either directly across the Empty Quarter or through the UAE. See [Riyadh to Muscat](/routes/riyadh-to-muscat).",
          ],
        },
      ],
      cta: true,
    },
    {
      heading: "Documents: your responsibility",
      paragraphs: [
        "Every passenger, including children, needs a valid passport and the right visa or entry permission for the destination country. The rules depend on nationality and residency and can change, so check them with the official authorities of the country you are visiting before you book. Residents of Saudi Arabia also need a valid exit and re-entry visa. We cannot arrange visas, and if a passenger is refused entry, the trip cannot continue for them.",
        "When you book, tell us the nationality of each passenger. It helps us plan the time at the border.",
      ],
    },
    {
      heading: "Planning around the border",
      paragraphs: [
        "Border waits are the part of the journey nobody can promise. Weekends, school holidays, Eid and big events in the destination country are the busiest times, and a crossing that takes minutes on a weekday morning can take hours on a holiday evening. If you have a flight, a check-in time or an event at the other end, tell us and we will build in a generous margin.",
        "Keep passports and documents in your hand luggage, not in a suitcase in the boot. Officers may also inspect the vehicle and luggage, so pack in a way that makes that easy.",
      ],
    },
    {
      heading: "Choosing a vehicle for a long trip",
      paragraphs: [
        "Most cross-border trips are long, and some take a full day. Space and comfort matter more than on a city ride. Tell us how many passengers and bags you have and we will suggest a sedan, SUV or van. See [the fleet](/fleet).",
      ],
    },
  ],
  locationSlugs: ["riyadh", "dammam", "al-khobar"],
  airportSlugs: ["riyadh-airport", "dammam-airport"],
  routeSlugs: [
    "dammam-to-bahrain",
    "riyadh-to-bahrain",
    "riyadh-to-doha",
    "dammam-to-doha",
    "riyadh-to-dubai",
    "riyadh-to-kuwait",
  ],
  faqs: [
    {
      question: "Which GCC countries can I travel to by taxi from Saudi Arabia?",
      answer:
        "We arrange trips to the UAE, Qatar, Bahrain, Kuwait and Oman. See each route page for distances and crossings.",
    },
    {
      question: "Do you arrange visas?",
      answer:
        "No. Each passenger is responsible for their own passport, visa or entry permission, and, for residents of Saudi Arabia, an exit and re-entry visa.",
    },
    {
      question: "How long will we wait at the border?",
      answer:
        "Nobody can promise that. It varies from minutes to hours depending on the day, the season and the crossing.",
    },
    {
      question: "Can you also bring us back to Saudi Arabia?",
      answer: "Ask when you book and tell us the return date and pickup address.",
    },
    {
      question: "How is a cross-border trip priced?",
      answer:
        "It depends on the route, the vehicle and the group. Send both addresses, the date, the group size and the passengers' nationalities, and we confirm the price before you travel.",
    },
  ],
};

export const gccServiceCtaLine =
  "Send your pickup, your destination in the GCC, the date, the group size and everyone's nationality, and we will confirm the car and the price.";
