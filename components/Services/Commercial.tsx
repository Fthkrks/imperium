"use client";

import React from 'react';
import { useSiteData } from "@/components/SiteDataContext";
import { ServiceCardGrid } from "@/components/ServiceCard";

function Commercial() {
  const { servicesCommercial } = useSiteData();
  return (
    <section className="commercial-section my-10!">
      <div className="services-category svc-panel">
        <h3 className="services-category-title">
          <svg
            fill="none"
            height={22}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            viewBox="0 0 24 24"
            width={22}
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect height={14} rx={2} ry={2} width={20} x={2} y={7} />
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          </svg>
          Commercial
        </h3>
        <ServiceCardGrid commercial services={servicesCommercial || []} />
      </div>
    </section>
  )
}

export default Commercial