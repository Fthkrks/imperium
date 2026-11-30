import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import Contact from "@/components/Home/Contact";
import { LuxuryHero, LuxuryHubSeo } from "@/components/LuxuryBlocks";
import { BUSINESS } from "@/lib/business";
import { getServiceAreas } from "@/lib/redis-fetch";

const title = `High-End & Luxury Appliance Repair in Houston, TX | ${BUSINESS.name}`;
const description =
  "Repair for Wolf, Sub-Zero, Thermador, Viking and Monogram appliances across the greater Houston area: ranges, wall ovens, cooktops, built-in refrigerators and wine storage.";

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
        title="High-End & Luxury Appliance"
        highlight="Repair in Houston"
        description="We repair Wolf, Sub-Zero, Thermador, Viking and Monogram ranges, wall ovens, cooktops, built-in refrigerators and wine storage across the greater Houston area."
        image="range"
      />
      <LuxuryHubSeo areas={areas} />
      <Contact />
    </SiteShell>
  );
}
