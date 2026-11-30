"use client";

import React from 'react';
import { useSiteData } from "@/components/SiteDataContext";

type WhyFeature = {
  title?: string;
  description?: string;
  icon?: string;
};

const STATS = [
  { value: "Same Day", label: "Appointments when slots are open" },
  { value: "90 Days", label: "Warranty on parts, 30 days on labor" },
  { value: "$51", label: "Service fee when you book online" },
  { value: "6 Days", label: "Open Monday through Saturday" },
];

function Why() {
  const { why } = useSiteData();
  const whyData = why || { features: [] };
  const features = Array.isArray(whyData.features) ? (whyData.features as WhyFeature[]) : [];

  return (
    <section className="why-us-new why-v2" id="why-us">
      <div className="container">
        <div className="why-v2-layout">
          <div className="why-v2-intro">
            <span className="why-v2-eyebrow">Why Us</span>
            <h2 className="why-us-new-title">Why Houston Homeowners Choose Imperium</h2>
            <p>
              Licensed and insured technicians, honest pricing and repairs that are backed by a written warranty.
            </p>
            <div className="why-v2-stats">
              {STATS.map((stat) => (
                <div className="why-v2-stat" key={stat.value}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="why-v2-grid">
            {features.map((feature, idx) => (
              <div key={idx} className="why-v2-card">
                <div
                  className="why-v2-icon"
                  dangerouslySetInnerHTML={{ __html: feature.icon ?? '' }}
                />
                <h3>{feature.title ?? ''}</h3>
                <p>{feature.description ?? ''}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Why;
