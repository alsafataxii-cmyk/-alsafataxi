import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import Band from "@/components/ui/Band";
import SectionHeading from "@/components/ui/SectionHeading";
import LocationCard from "@/components/ui/LocationCard";
import { locations } from "@/lib/data";
import { getRoutePage } from "@/lib/content/routes";
import { kingdomLocationPages } from "@/lib/content/locations-kingdom";

const westernSlugs = new Set(["makkah", "madinah", "jeddah", "taif"]);

/* Saudi cities beyond the Holy Cities cluster, as compact cards */
export function MoreSaudiCities() {
  return (
    <Band tone="sand">
      <SectionHeading
        eyebrow="Across the Kingdom"
        title="Taxi Service Across Saudi Arabia"
        description="Beyond Makkah, Madinah, Jeddah and Taif, we drive in the capital, the Eastern Province, the north-west and the south."
      />
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kingdomLocationPages
          .filter((page) => !westernSlugs.has(page.slug))
          .map((page) => (
            <li key={page.slug}>
              <Link
                href={`/locations/${page.slug}`}
                data-reveal
                className="card-lift group flex h-full flex-col gap-2 border border-brand-gray bg-white p-5 hover:border-brand-gold"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  {page.tagline}
                </span>
                <span className="text-lg font-bold text-brand-dark">{page.name} Taxi Service</span>
                <span className="text-sm leading-relaxed text-brand-dark/70">{page.heroDescription}</span>
                <span className="mt-auto cta-chip">
                  See {page.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </Band>
  );
}

const gccRoutes = [
  "dammam-to-bahrain",
  "riyadh-to-bahrain",
  "riyadh-to-doha",
  "dammam-to-doha",
  "riyadh-to-dubai",
  "riyadh-to-abu-dhabi",
  "dammam-to-kuwait",
  "riyadh-to-muscat",
];

/* Cross-border trips from Saudi Arabia to the GCC */
export function GccCrossBorder() {
  return (
    <Band>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <div className="flex flex-col gap-5">
          <SectionHeading
            eyebrow="GCC"
            title="Cross-Border Taxi to the UAE, Qatar, Bahrain, Kuwait & Oman"
          />
          <p data-reveal className="text-base leading-relaxed text-brand-dark/70">
            We drive from Riyadh, Dammam and other Saudi cities across the border to the
            neighbouring Gulf countries, door to door in one vehicle. Border time is always extra,
            and every passenger needs a valid passport and the right visa or entry permission.
          </p>
          <Link href="/services/gcc-cross-border-transfers" className="group cta-chip w-fit">
            <Globe className="h-4 w-4" aria-hidden="true" />
            How cross-border trips work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {gccRoutes.map((slug) => {
            const page = getRoutePage(slug);
            if (!page) return null;
            return (
              <li key={slug}>
                <Link
                  href={`/routes/${slug}`}
                  data-reveal
                  className="card-lift flex h-full flex-col gap-1 border border-brand-gray bg-white p-4 hover:border-brand-gold"
                >
                  <span className="font-semibold text-brand-dark">
                    {page.from} to {page.to}
                  </span>
                  <span className="text-xs text-brand-dark/60">
                    {page.distance} · {page.duration}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Band>
  );
}

const westernAirports = new Set(["jeddah-airport", "madinah-airport", "taif-airport"]);

/* Airports outside the Jeddah, Madinah and Taif cluster */
export function MoreSaudiAirports() {
  const airports = locations.filter(
    (location) => location.type === "airport" && !westernAirports.has(location.slug),
  );
  return (
    <Band tone="sand">
      <SectionHeading
        eyebrow="More airports"
        title="Airport Transfers Across Saudi Arabia"
        description="Riyadh, Dammam, AlUla, Abha and Tabuk, with onward travel to any city we serve."
      />
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {airports.map((location) => (
          <LocationCard key={location.slug} location={location} />
        ))}
      </div>
    </Band>
  );
}
