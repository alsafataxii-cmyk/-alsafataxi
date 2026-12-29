import type { LucideIcon } from "lucide-react";
import {
  Plane,
  Car,
  CarFront,
  Bus,
  MapPinned,
  UserRound,
  Building2,
  Briefcase,
  ShieldCheck,
  Clock,
  Award,
  Gauge,
  HeartHandshake,
  Landmark,
  PlaneTakeoff,
  Route,
  Globe,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    description:
      "Private pickups and drop-offs at Jeddah, Riyadh, Dammam, Madinah and other Saudi airports, with onward travel anywhere in the Kingdom.",
    longDescription:
      "Book a private pickup or drop-off at King Abdulaziz International (Jeddah), Prince Mohammad bin Abdulaziz International (Madinah) Taif, King Khalid (Riyadh), King Fahd (Dammam) and other airports across Saudi Arabia, with onward travel to hotels anywhere in the Kingdom. Share your flight number when you book so the pickup is planned around your arrival.",
    icon: Plane,
  },
  {
    slug: "ziyarat-tours",
    title: "Ziyarat Tours",
    description:
      "Guided taxi tours to the historic and religious sites of Makkah and Madinah.",
    longDescription:
      "Visit the significant historical and religious sites of Makkah and Madinah — including Jabal al-Noor, Jabal Uhud, Quba Mosque and more — with a patient driver and a private, comfortable vehicle at your own pace.",
    icon: Landmark,
  },
  {
    slug: "city-taxi",
    title: "City Taxi",
    description: "Pre-booked private taxis for everyday journeys within the city.",
    longDescription:
      "For everyday journeys around town, Al Safa Taxi offers pre-booked private rides with a driver who arrives at an agreed time, in cities across Saudi Arabia, from Riyadh and Dammam to Makkah, Madinah and Jeddah.",
    icon: Car,
  },
  {
    slug: "intercity-transfers",
    title: "Intercity Transfers",
    description: "Comfortable, direct travel between cities across Saudi Arabia.",
    longDescription:
      "Travel between Saudi cities, from Makkah and Madinah to Riyadh, Dammam, AlUla and Abha, in a private vehicle, door to door, with your group and luggage together and stops planned for prayer and rest.",
    icon: MapPinned,
  },
  {
    slug: "private-chauffeur",
    title: "Private Chauffeur",
    description: "Dedicated, professionally trained drivers for your schedule.",
    longDescription:
      "Engage a private chauffeur by the hour, day or for a multi-day itinerary. Ideal for executives, families and visitors who want one driver for the duration of their stay.",
    icon: UserRound,
  },
  {
    slug: "hotel-transfers",
    title: "Hotel Transfers",
    description:
      "Airport pickups, hotel-to-hotel moves and departures in cities across Saudi Arabia.",
    longDescription:
      "Private transfers to and from your hotel, planned around your check-in and checkout times, including hotels near the Haram and the Prophet's Mosque where vehicle access can vary.",
    icon: Building2,
  },
  {
    slug: "business-transportation",
    title: "Business Transportation",
    description: "Polished transportation for corporate travel and events.",
    longDescription:
      "From single executive transfers to transportation for delegations and corporate events, planned around your guest numbers, arrival times and venues.",
    icon: Briefcase,
  },
  {
    slug: "gcc-cross-border-transfers",
    title: "GCC Cross-Border Transfers",
    description: "Private cars from Saudi Arabia to the UAE, Qatar, Bahrain, Kuwait and Oman.",
    longDescription:
      "Door-to-door journeys from Riyadh, Dammam and other Saudi cities across the border to Dubai, Abu Dhabi, Doha, Bahrain, Kuwait and Muscat, planned around border crossings and your documents.",
    icon: Globe,
  },
];

export const umrahService: Service = {
  slug: "umrah-transportation",
  title: "Umrah Transportation",
  description:
    "Airport, hotel, Makkah to Madinah and Ziyarat transport for every stage of your Umrah trip.",
  longDescription:
    "Private transport for each stage of an Umrah trip: airport transfers, hotel transfers, journeys between Makkah and Madinah with stops planned, and Ziyarat visits, for individuals, families and groups.",
  icon: Route,
};

export type ServiceCardEntry = { service: Service; href: string };

const [airportService, ...otherServices] = services;

export const serviceCards: ServiceCardEntry[] = [
  { service: airportService, href: `/services/${airportService.slug}` },
  { service: umrahService, href: "/umrah-transportation" },
  ...otherServices.map((service) => ({ service, href: `/services/${service.slug}` })),
];

export type FleetVehicle = {
  slug: string;
  name: string;
  className: string;
  passengers: number;
  luggage: number;
  description: string;
  features: string[];
  icon: LucideIcon;
};

export const fleet: FleetVehicle[] = [
  {
    slug: "executive-sedan",
    name: "Executive Sedan",
    className: "Standard Class",
    passengers: 3,
    luggage: 2,
    description:
      "A refined, efficient choice for city travel and business transfers.",
    features: ["Professional driver", "Air-conditioned cabin", "Suited to city and business travel"],
    icon: Car,
  },
  {
    slug: "premium-suv",
    name: "Premium SUV",
    className: "Comfort Class",
    passengers: 5,
    luggage: 4,
    description: "Extra space and elevated comfort for families and small groups.",
    features: ["Spacious cabin", "Extra luggage capacity", "Suited to families"],
    icon: CarFront,
  },
  {
    slug: "luxury-van",
    name: "Luxury Van",
    className: "Group Class",
    passengers: 8,
    luggage: 6,
    description: "The practical choice for group transfers and larger parties.",
    features: ["Group seating", "Ideal for airport groups", "Generous luggage space"],
    icon: Bus,
  },
  {
    slug: "vip-chauffeur",
    name: "VIP Chauffeur Car",
    className: "First Class",
    passengers: 3,
    luggage: 2,
    description: "Our top-tier vehicle and driver pairing for executives and VIP guests.",
    features: ["Professional chauffeur", "Premium comfort", "Suited to executives and VIP guests"],
    icon: Car,
  },
];

export type LocationEntry = {
  slug: string;
  name: string;
  subtitle: string;
  type: "city" | "airport";
  href: string;
};

export const locations: LocationEntry[] = [
  { slug: "makkah", name: "Makkah", subtitle: "Holy City", type: "city", href: "/locations/makkah" },
  { slug: "madinah", name: "Madinah", subtitle: "Holy City", type: "city", href: "/locations/madinah" },
  {
    slug: "jeddah",
    name: "Jeddah",
    subtitle: "Red Sea Gateway",
    type: "city",
    href: "/locations/jeddah",
  },
  { slug: "taif", name: "Taif", subtitle: "Highland City", type: "city", href: "/locations/taif" },
  { slug: "riyadh", name: "Riyadh", subtitle: "Capital City", type: "city", href: "/locations/riyadh" },
  { slug: "dammam", name: "Dammam", subtitle: "Eastern Province", type: "city", href: "/locations/dammam" },
  { slug: "al-khobar", name: "Al Khobar", subtitle: "Gulf Coast", type: "city", href: "/locations/al-khobar" },
  { slug: "yanbu", name: "Yanbu", subtitle: "Red Sea Port", type: "city", href: "/locations/yanbu" },
  { slug: "alula", name: "AlUla", subtitle: "Heritage Oasis", type: "city", href: "/locations/alula" },
  { slug: "tabuk", name: "Tabuk", subtitle: "Northwest Gateway", type: "city", href: "/locations/tabuk" },
  { slug: "abha", name: "Abha", subtitle: "Asir Highlands", type: "city", href: "/locations/abha" },
  { slug: "qassim", name: "Qassim", subtitle: "Central Region", type: "city", href: "/locations/qassim" },
  { slug: "hail", name: "Hail", subtitle: "Northern Region", type: "city", href: "/locations/hail" },
  { slug: "jazan", name: "Jazan", subtitle: "Southern Coast", type: "city", href: "/locations/jazan" },
  { slug: "jubail", name: "Jubail", subtitle: "Industrial Coast", type: "city", href: "/locations/jubail" },
  {
    slug: "jeddah-airport",
    name: "King Abdulaziz International",
    subtitle: "Jeddah · JED",
    type: "airport",
    href: "/airports/jeddah-airport",
  },
  {
    slug: "madinah-airport",
    name: "Prince Mohammad bin Abdulaziz International",
    subtitle: "Madinah · MED",
    type: "airport",
    href: "/airports/madinah-airport",
  },
  {
    slug: "taif-airport",
    name: "Taif International Airport",
    subtitle: "Taif · TIF",
    type: "airport",
    href: "/airports/taif-airport",
  },
  {
    slug: "riyadh-airport",
    name: "King Khalid International",
    subtitle: "Riyadh · RUH",
    type: "airport",
    href: "/airports/riyadh-airport",
  },
  {
    slug: "dammam-airport",
    name: "King Fahd International",
    subtitle: "Dammam · DMM",
    type: "airport",
    href: "/airports/dammam-airport",
  },
  {
    slug: "alula-airport",
    name: "AlUla International",
    subtitle: "AlUla · ULH",
    type: "airport",
    href: "/airports/alula-airport",
  },
  {
    slug: "abha-airport",
    name: "Abha International",
    subtitle: "Abha · AHB",
    type: "airport",
    href: "/airports/abha-airport",
  },
  {
    slug: "tabuk-airport",
    name: "Prince Sultan bin Abdulaziz",
    subtitle: "Tabuk · TUU",
    type: "airport",
    href: "/airports/tabuk-airport",
  },
];

export type TrustHighlight = {
  title: string;
  icon: LucideIcon;
};

export const trustHighlights: TrustHighlight[] = [
  { title: "Professional Drivers", icon: ShieldCheck },
  { title: "Comfortable Vehicles", icon: Car },
  { title: "Airport Transfers", icon: PlaneTakeoff },
  { title: "24/7 Booking", icon: Clock },
  { title: "Reliable Service", icon: Award },
];

export type WhyItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyAlSafa: WhyItem[] = [
  {
    title: "Professional Drivers",
    description:
      "Courteous, professionally presented drivers for airport transfers, city rides and long journeys.",
    icon: UserRound,
  },
  {
    title: "Planned Around Your Schedule",
    description:
      "Share your flight, hotel and timings and we plan the pickup around them, not the other way round.",
    icon: Clock,
  },
  {
    title: "Clear Pricing",
    description:
      "Ask for a quote by call or WhatsApp and confirm the price and vehicle before you travel.",
    icon: Gauge,
  },
  {
    title: "Comfortable Vehicles",
    description:
      "Cars, SUVs and vans to suit individuals, families and groups, with room for luggage.",
    icon: Car,
  },
  {
    title: "Saudi Arabia & GCC",
    description:
      "From Umrah transfers in Makkah and Madinah to Riyadh, Dammam and cross-border trips to the Gulf.",
    icon: Landmark,
  },
  {
    title: "Always Available",
    description: "Call or message us at any time. Our booking line is open 24 hours a day.",
    icon: HeartHandshake,
  },
];
