import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import Contact from "@/components/Home/Contact";
import { LuxuryHero, LuxuryHubSeo } from "@/components/LuxuryBlocks";
import { BUSINESS } from "@/lib/business";
import { getServiceAreas } from "@/lib/redis-fetch";

const title = `${BUSINESS.name} | Luxury Brand Appliance Service in Houston, TX`;
const description =
  `${BUSINESS.name} services Wolf, Sub-Zero, Thermador, Viking, Monogram, Miele, JennAir, Gaggenau and other luxury brands across the greater Houston area.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/luxury-appliance-repair" },
  openGraph: { title, description, url: "/luxury-appliance-repair", images: ["/images/luxury/range.webp"] },
};

export default async function LuxuryAppliancePage() {
  const areas = await getServiceAreas();
  return (
    <SiteShell forceSolidHeader>
      <LuxuryHero
        title={BUSINESS.name}
        highlight="for Luxury Brands in Houston"
        description="We repair Wolf, Sub-Zero, Thermador, Viking, Monogram, Miele, JennAir, Gaggenau, Dacor, Bosch, Bertazzoni, U-Line and Scotsman appliances across the greater Houston area."
        image="range"
      />
      <LuxuryHubSeo areas={areas} />
      <Contact />
    </SiteShell>
  );
}
