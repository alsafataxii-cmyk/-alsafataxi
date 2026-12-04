import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Taxi Service in Saudi Arabia & GCC",
    description:
      "Private taxi across Saudi Arabia: airport transfers, Umrah transport, intercity rides from Riyadh, Jeddah and Dammam, and cross-border trips to the GCC. Book 24/7.",
    path: "/",
  }),
  title: { absolute: "Taxi Service in Saudi Arabia & GCC | Al Safa Taxi" },
};

export default function Home() {
  return <HomePage />;
}
