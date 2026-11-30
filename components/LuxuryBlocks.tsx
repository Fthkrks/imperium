import { BUSINESS } from "@/lib/business";
import { LUXURY_BRANDS, LUXURY_IMAGE_ALT, type LuxuryBrand, type LuxuryImage, type LuxuryService } from "@/lib/luxury";
import {
  AreaLinks,
  Breadcrumbs,
  COST_TEXT,
  FaqList,
  HOUSTON_AREA,
  JsonLd,
  Pricing,
  Section,
  WARRANTY_TEXT,
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  type Area,
  type Faq,
} from "@/components/SeoBlocks";

export function luxuryImageSrc(image: LuxuryImage) {
  return `/images/luxury/${image}.webp`;
}

function independentNote(brandName: string, owner: string) {
  return `Imperium Appliance Repair is an independent repair company. We are not affiliated with, authorized by or endorsed by ${brandName} or ${owner}. ${brandName} is a trademark of its owner and is used here only to describe the appliances we repair. If your appliance is still under a manufacturer warranty, check your coverage before scheduling.`;
}

export function LuxuryHero({
  title,
  highlight,
  description,
  image,
  eager = true,
}: {
  title: string;
  highlight: string;
  description: string;
  image: LuxuryImage;
  eager?: boolean;
}) {
  return (
    <section className="detail-hero">
      <div className="detail-hero-bg-pattern" />
      <div className="detail-hero-glow detail-hero-glow-1" />
      <div className="detail-hero-glow detail-hero-glow-2" />
      <div className="container detail-hero-content">
        <div className="detail-hero-grid">
          <div className="detail-hero-text">
            <span className="lux-eyebrow">High-End Appliance Repair · Houston, TX</span>
            <h1>
              {title} <span className="text-orange">{highlight}</span>
            </h1>
            <p className="detail-hero-description">{description}</p>
            <div className="detail-hero-actions">
              <a className="dhero-btn-primary hover:bg-[#11528E]! open-form-trigger" href="#">
                Book Online: $51 Service Fee
              </a>
              <a className="dhero-btn-secondary" href={BUSINESS.phoneHref}>
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
          <div className="detail-hero-visual">
            <div className="dhero-image-frame lux-hero-frame">
              <img
                alt={LUXURY_IMAGE_ALT[image]}
                className="lux-hero-image"
                height={480}
                width={480}
                fetchPriority={eager ? "high" : undefined}
                src={luxuryImageSrc(image)}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="lux-hero-spacer" />
    </section>
  );
}

function ServiceCard({ brand, service }: { brand: LuxuryBrand; service: LuxuryService }) {
  return (
    <a className="lux-card" href={`/brands/${brand.slug}/${service.slug}`}>
      <img alt={LUXURY_IMAGE_ALT[service.image]} height={160} loading="lazy" src={luxuryImageSrc(service.image)} width={160} />
      <span className="lux-card-title">
        {brand.name} {service.label} Repair
      </span>
      <span className="lux-card-link">View details →</span>
    </a>
  );
}

export function LuxuryServiceCards({ brand, exclude }: { brand: LuxuryBrand; exclude?: string }) {
  const services = brand.services.filter((service) => service.slug !== exclude);
  if (services.length === 0) return null;
  return (
    <div className="lux-grid">
      {services.map((service) => (
        <ServiceCard brand={brand} key={service.slug} service={service} />
      ))}
    </div>
  );
}

export function LuxuryBrandGrid({ heading = "High-End Brands We Repair" }: { heading?: string }) {
  return (
    <section className="lux-section">
      <div className="container">
        <div className="lux-section-header">
          <span className="lux-eyebrow lux-eyebrow-dark">Luxury Appliance Specialists</span>
          <h2>{heading}</h2>
          <p>
            Built-in refrigeration, professional ranges and wall ovens need careful diagnosis. We repair these brands in
            homes across the greater Houston area.
          </p>
        </div>
        <div className="lux-grid lux-brand-grid">
          {LUXURY_BRANDS.map((brand) => (
            <div className="lux-card lux-brand-card" key={brand.slug}>
              <a href={`/brands/${brand.slug}`}>
                <img alt={LUXURY_IMAGE_ALT[brand.image]} height={160} loading="lazy" src={luxuryImageSrc(brand.image)} width={160} />
                <span className="lux-card-title">{brand.name} Repair</span>
              </a>
              <ul>
                {brand.services.map((service) => (
                  <li key={service.slug}>
                    <a href={`/brands/${brand.slug}/${service.slug}`}>{service.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="lux-section-more">
          <a href="/luxury-appliance-repair">See all luxury appliance repair services →</a>
        </p>
      </div>
    </section>
  );
}

export function LuxuryServiceSeo({
  brand,
  service,
  areas,
}: {
  brand: LuxuryBrand;
  service: LuxuryService;
  areas: Area[];
}) {
  const name = `${brand.name} ${service.label} Repair`;
  const lower = service.label.toLowerCase();
  const path = `/brands/${brand.slug}/${service.slug}`;
  const crumbs: Array<[string, string]> = [
    ["Home", "/"],
    ["Luxury Appliance Repair", "/luxury-appliance-repair"],
    [`${brand.name} Repair`, `/brands/${brand.slug}`],
    [name, path],
  ];
  const faqs: Faq[] = [
    {
      question: `Do you repair ${brand.name} ${lower}s in Houston?`,
      answer: `Yes. Imperium Appliance Repair repairs ${brand.name} ${lower}s in homes across the greater Houston area. We offer same-day appointments when slots are available.`,
    },
    {
      question: `How much does ${brand.name} ${lower} repair cost?`,
      answer: `The total depends on the failed part and the labor involved. ${COST_TEXT}`,
    },
    { question: `Are you an authorized ${brand.name} service provider?`, answer: independentNote(brand.name, brand.owner) },
    { question: "What warranty comes with the repair?", answer: WARRANTY_TEXT },
  ];

  return (
    <div className="container seo-content">
      <JsonLd data={serviceSchema(`${name} in Houston, TX`, path, HOUSTON_AREA)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={crumbs} />
      <Section title={`${name} in Houston, TX`}>
        <p>{service.intro}</p>
      </Section>
      <Section title={`Common ${brand.name} ${service.label} Problems`}>
        <ul className="seo-list">
          {service.problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      </Section>
      <Section title="How We Diagnose and Repair It">
        <ul className="seo-list">
          {service.approach.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
        <p className="lux-tip">
          <strong>Tip:</strong> {service.tip}
        </p>
      </Section>
      <Pricing />
      <Section title={`Other ${brand.name} Appliances We Repair`}>
        <LuxuryServiceCards brand={brand} exclude={service.slug} />
        <p>
          Also see our <a href={`/brands/${brand.slug}`}>{brand.name} repair page</a> and{" "}
          <a href="/luxury-appliance-repair">all luxury brands</a>.
        </p>
      </Section>
      <AreaLinks title={`${brand.name} Repair Service Areas`} areas={areas} />
      <FaqList faqs={faqs} />
    </div>
  );
}

export function BrandLuxurySection({ brand }: { brand: LuxuryBrand }) {
  return (
    <div className="container seo-content">
      <Section title={`${brand.name} Appliances We Repair`}>
        <p>{brand.summary}</p>
        <LuxuryServiceCards brand={brand} />
      </Section>
    </div>
  );
}

export function LuxuryHubSeo({ areas }: { areas: Area[] }) {
  const path = "/luxury-appliance-repair";
  const crumbs: Array<[string, string]> = [["Home", "/"], ["Luxury Appliance Repair", path]];
  const faqs: Faq[] = [
    {
      question: "Which high-end appliance brands do you repair?",
      answer: `We repair ${LUXURY_BRANDS.map((brand) => brand.name).join(", ")} and other premium brands, including ranges, wall ovens, cooktops, built-in refrigerators, freezers, wine storage and dishwashers.`,
    },
    {
      question: "Are you factory authorized for these brands?",
      answer:
        "No. Imperium Appliance Repair is an independent repair company and is not affiliated with or authorized by these manufacturers. If your appliance is still under a manufacturer warranty, check your coverage before scheduling.",
    },
    { question: "How much is the service call?", answer: COST_TEXT },
    {
      question: "Do you repair built-in appliances without removing the cabinetry?",
      answer:
        "Most repairs are done in place. When a built-in unit has to be pulled out to reach a part, we explain why and take care to protect your floors and cabinets.",
    },
  ];

  return (
    <div className="container seo-content">
      <JsonLd data={serviceSchema("High-End and Luxury Appliance Repair in Houston, TX", path, HOUSTON_AREA)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={crumbs} />
      <Section title="Why High-End Appliances Need a Careful Repair">
        <p>
          Luxury appliances are built into your kitchen and cost far more to replace than standard models. A built-in
          refrigerator may have separate cooling systems and a condenser behind a top grille. A professional range combines
          high-output gas burners with a large oven and precise controls. Getting the diagnosis right the first time saves
          money and protects your cabinetry.
        </p>
        <p>
          Our technicians test the actual cause, explain what failed and go over the cost before starting any work.
        </p>
      </Section>
      {LUXURY_BRANDS.map((brand) => (
        <Section key={brand.slug} title={`${brand.name} Appliance Repair`}>
          <p>
            {brand.summary} <a href={`/brands/${brand.slug}`}>More about {brand.name} repair</a>.
          </p>
          <LuxuryServiceCards brand={brand} />
        </Section>
      ))}
      <Pricing />
      <AreaLinks title="High-End Appliance Repair Service Areas" areas={areas} suffix="Luxury Appliance Repair" />
      <FaqList faqs={faqs} />
    </div>
  );
}
