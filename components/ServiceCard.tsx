import { toServiceHref } from "@/lib/routes";
import { servicePhoto } from "@/lib/service-photos";

type Service = { title?: string; description?: string; href?: string; icon?: unknown };

function isInlineSvg(icon: unknown): icon is string {
  if (typeof icon !== "string") return false;
  const value = icon.trim();
  return value.startsWith("<svg") || value.startsWith("<?xml");
}

function sanitizeInlineSvg(svg: string): string {
  return svg
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "");
}

function CardImage({ service, commercial }: { service: Service; commercial: boolean }) {
  const title = service.title || "Appliance";
  const photo = servicePhoto(service.title, commercial);
  if (photo) {
    return <img alt={`${title} repair`} height={76} loading="lazy" src={photo} width={76} />;
  }
  if (isInlineSvg(service.icon)) {
    return <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: sanitizeInlineSvg(service.icon) }} />;
  }
  return typeof service.icon === "string" && service.icon.trim() ? (
    <img alt={title} height={44} loading="lazy" src={service.icon.trim()} width={44} />
  ) : null;
}

export function ServiceCard({ service, commercial = false }: { service: Service; commercial?: boolean }) {
  return (
    <a className="svc-card" href={toServiceHref(service.href)}>
      <span className="svc-card-img">
        <CardImage commercial={commercial} service={service} />
      </span>
      <span className="svc-card-title">{service.title}</span>
      {service.description ? <span className="svc-card-desc">{service.description}</span> : null}
      <span className="svc-card-link">
        Repair
        <svg aria-hidden="true" fill="none" height="14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" width="14">
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      </span>
    </a>
  );
}

export function ServiceCardGrid({ services, commercial = false }: { services: Service[]; commercial?: boolean }) {
  return (
    <div className="svc-grid">
      {services.map((service, index) => (
        <ServiceCard commercial={commercial} key={`${service?.title || "service"}-${index}`} service={service ?? {}} />
      ))}
    </div>
  );
}
