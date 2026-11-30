import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import Contact from "@/components/Home/Contact";
import { LuxuryHero, LuxuryServiceSeo, luxuryImageSrc } from "@/components/LuxuryBlocks";
import { BUSINESS } from "@/lib/business";
import { LUXURY_BRANDS, findLuxuryService } from "@/lib/luxury";
import { getServiceAreas } from "@/lib/redis-fetch";

type PageProps = {
  params: Promise<{ slug: string; appliance: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return LUXURY_BRANDS.flatMap((brand) => brand.services.map((service) => ({ slug: brand.slug, appliance: service.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, appliance } = await params;
  const match = findLuxuryService(slug, appliance);
  if (!match) return {};
  const { brand, service } = match;
  const title = `${brand.name} ${service.label} Repair in Houston, TX | ${BUSINESS.name}`;
  const description = `${brand.name} ${service.label.toLowerCase()} repair across the greater Houston area. Same-day appointments when available, $51 service fee when you book online. Call ${BUSINESS.phone}.`;
  const path = `/brands/${slug}/${appliance}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [luxuryImageSrc(service.image)] },
  };
}

export default async function LuxuryServicePage({ params }: PageProps) {
  const { slug, appliance } = await params;
  const match = findLuxuryService(slug, appliance);
  if (!match) notFound();
  const { brand, service } = match;
  const areas = await getServiceAreas();

  return (
    <SiteShell forceSolidHeader>
      <LuxuryHero
        title={`${brand.name} ${service.label}`}
        highlight="Repair in Houston"
        description={`${BUSINESS.name} diagnoses and repairs ${brand.name} ${service.label.toLowerCase()}s across the greater Houston area. Book online and pay a $51 service fee instead of $85.`}
        image={service.image}
      />
      <LuxuryServiceSeo areas={areas} brand={brand} service={service} />
      <Contact />
    </SiteShell>
  );
}
