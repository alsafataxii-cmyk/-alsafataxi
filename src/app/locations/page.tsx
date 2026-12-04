import HubArticle from "@/components/ui/HubArticle";
import { hubExtras } from "@/lib/content/extra-hubs";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import SectionHeading from "@/components/ui/SectionHeading";
import LocationCard from "@/components/ui/LocationCard";
import CTASection from "@/components/ui/CTASection";
import FaqSection from "@/components/ui/FaqSection";
import { locationsFaqs } from "@/lib/content/index-faqs";
import { locations } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/ui/JsonLd";
import { collectionSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Taxi Locations Across Saudi Arabia",
  description:
    "Al Safa Taxi serves cities and airports across Saudi Arabia, from Makkah, Madinah and Jeddah to Riyadh, Dammam, AlUla and Abha. Choose your city for details.",
  path: "/locations",
});

export default function LocationsPage() {
  const cities = locations.filter((location) => location.type === "city");
  const airports = locations.filter((location) => location.type === "airport");

  return (
    <>
      <JsonLd
        data={collectionSchema({
          name: "Taxi Service Areas",
          description: "Private taxi service in cities across Saudi Arabia, plus their airports.",
          path: "/locations",
          items: [...cities, ...airports].map((item) => ({ name: item.name, href: item.href })),
        })}
      />
      <PageHero
        eyebrow="Where We Drive"
        title="Cities & Airports We Serve"
        description="We serve cities and airports across Saudi Arabia. Choose a city or airport for taxi and transfer details."
      />
      <Breadcrumbs items={[{ label: "Locations", href: "/locations" }]} />

      <section className="bg-white">
        <div className="mx-auto max-w-8xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex max-w-3xl flex-col gap-5">
            <SectionHeading eyebrow="Cities" title="Taxi Service Across Saudi Arabia" />
            <p className="text-base leading-relaxed text-brand-dark/70">
              We drive across Saudi Arabia, from the Holy Cities in the west to Riyadh, the
              Eastern Province and the north and south. Each city has its own roads and routines:
              vehicle access can be limited around the Haram in Makkah and the Prophet&apos;s Mosque
              in Madinah, Riyadh is spread out, and Abha and Taif sit in the mountains. Choose a city for practical details on how we plan journeys there.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>

          <div className="mt-16">
            <SectionHeading eyebrow="Airports" title="Airport Coverage" />
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {airports.map((location) => (
                <LocationCard key={location.slug} location={location} />
              ))}
            </div>
          </div>

          <p className="mt-16 max-w-3xl text-base leading-relaxed text-brand-dark/70">
            Travelling between cities? See our{" "}
            <Link href="/routes" className="font-semibold text-brand-primary underline">
              popular taxi routes
            </Link>{" "}
            or our{" "}
            <Link
              href="/umrah-transportation"
              className="font-semibold text-brand-primary underline"
            >
              Umrah transportation
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <HubArticle sections={hubExtras.locations} />

      <FaqSection faqs={locationsFaqs} tone="gray" title="Service Area FAQs" />

      <CTASection
        title="Don't See Your Destination?"
        description="Contact us to ask about a journey not listed here and we will plan it with you."
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
