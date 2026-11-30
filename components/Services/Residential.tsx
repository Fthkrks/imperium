"use client";

import React from 'react'
import { useSiteData } from "@/components/SiteDataContext";
import { ServiceCardGrid } from "@/components/ServiceCard";

function Residential() {
  const { servicesResidential } = useSiteData();
  return (
    <section className="services-section" style={{ marginTop: "3rem", marginBottom: "3rem" }}>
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
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          Residential
        </h3>
        <ServiceCardGrid services={servicesResidential || []} />
      </div>
    </section>
  )
}

export default Residential
