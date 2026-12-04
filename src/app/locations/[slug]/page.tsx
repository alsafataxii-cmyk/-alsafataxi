import { airportPagePhotos } from "@/lib/content/airport-photos";
import { kaabaNightImage } from "@/lib/content/images";
import { ctaLines } from "@/lib/content/cta-lines";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DetailPage from "@/components/ui/DetailPage";
import { pageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { buildRelated } from "@/lib/content/links";
import { getLocationPage, locationPages } from "@/lib/content/locations";

export const dynamicParams = false;

export function generateStaticParams() {
  return locationPages.map((location) => ({ slug: location.slug }));
}

type PageParams = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const page = getLocationPage(slug);
  if (!page) return {};

  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/locations/${slug}`,
  });
}

export default async function LocationDetailPage({ params }: PageParams) {
  const { slug } = await params;
  const page = getLocationPage(slug);
  if (!page) notFound();
  const photos = airportPagePhotos[`locations/${slug}`];

  const westernCluster = ["makkah", "madinah", "jeddah", "taif", "riyadh", "yanbu"];
  const otherLocations = (page.nearby ?? westernCluster).filter(
    (item) => item !== slug && locationPages.some((location) => location.slug === item),
  );
  const isHolyCity = slug === "makkah" || slug === "madinah";
  const umrahRelevant = isHolyCity || slug === "jeddah";

  return (
    <DetailPage
      eyebrow={`${page.name} · ${page.tagline}`}
      h1={page.h1}
      heroDescription={page.heroDescription}
      path={`/locations/${slug}`}
      breadcrumbs={[
        { label: "Locations", href: "/locations" },
        { label: page.name, href: `/locations/${slug}` },
      ]}
      intro={page.intro}
      figure={slug === "makkah" ? kaabaNightImage : undefined}
      photos={photos}
      sections={page.sections}
      facts={page.facts}
      factsTitle={`${page.name} at a Glance`}
      related={buildRelated({
        services: isHolyCity
          ? ["airport-transfers", "ziyarat-tours", "hotel-transfers", "city-taxi"]
          : ["airport-transfers", "city-taxi", "intercity-transfers", "private-chauffeur"],
        locations: otherLocations,
        airports: page.airportSlug ? [page.airportSlug] : [],
        routes: page.routeSlugs,
        includeUmrah: umrahRelevant,
      })}
      faqs={page.faqs}
      faqTitle={`${page.name} Taxi FAQs`}
      schema={serviceSchema({
        name: `${page.name} Taxi Service`,
        description: page.metaDescription,
        path: `/locations/${slug}`,
        areas: [page.name],
      })}
      ctaTitle={`Book a Taxi in ${page.name}`}
      ctaDescription={ctaLines[`locations/${slug}`]}
      bookingCity={page.name}
    />
  );
}
