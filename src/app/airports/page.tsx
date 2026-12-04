import type { Metadata } from "next";
import AirportsHubPage from "@/components/airports-hub/AirportsHubPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Saudi Airport Transfers | Jeddah, Riyadh, Dammam & More",
  description:
    "Private airport transfers at Jeddah (JED), Madinah (MED), Riyadh (RUH), Dammam (DMM), Taif, AlUla, Abha and Tabuk airports, with onward travel anywhere in Saudi Arabia. Book 24/7.",
  path: "/airports",
});

export default function AirportsPage() {
  return <AirportsHubPage />;
}
