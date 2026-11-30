"use client";

import React from "react";
import { useSiteData } from "@/components/SiteDataContext";
import { ServiceCardGrid } from "@/components/ServiceCard";

function Services() {
  const { servicesResidential = [], servicesCommercial = [] } = useSiteData();
  const groups = [
    { id: "residential", title: "Residential", services: servicesResidential },
    { id: "commercial", title: "Commercial", services: servicesCommercial },
  ];

  return (
    <>
      <section className="services" id="services">
        <div className="container">
          <div className="top">
            <h2>Our Appliance Repair Services in Houston</h2>
            <span>
              We repair and service all major appliances. Our technicians are
              ready to help with same-day assistance and expert repairs. Explore
              our service options below to find the right solution
            </span>
          </div>
          <div className="bottom">
            {groups.map((group) => (
              <div className="appliance-services svc-panel" key={group.id}>
                <div id={group.id} className="services-anchor" />
                <h3 className="services-category-title">{group.title}</h3>
                <ServiceCardGrid commercial={group.id === "commercial"} services={group.services} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
