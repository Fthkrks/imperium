import { LUXURY_BRAND_NAMES } from "@/lib/luxury-names"

/** Logo files for the everyday brands, each linked to its brand page. */
const LOGO_BRANDS = [
  { slug: "bosch", name: "Bosch", src: "/legacy/assets/20260218002904533_dccd50a9-08d4-48aa-a8b9-15dab143dc7d.jpg" },
  { slug: "whirlpool", name: "Whirlpool", src: "/legacy/assets/20260219113540085_de85eb0c-b81b-426a-ad28-fdeafc9a761f.png" },
  { slug: "kenmore", name: "Kenmore", src: "/legacy/assets/20260219113609200_2fb035c7-a746-4168-99b2-b8275f503788.webp" },
  { slug: "maytag", name: "Maytag", src: "/legacy/assets/20260219113629379_567a4459-7ea4-4510-8882-19c199113e62.webp" },
  { slug: "frigidaire", name: "Frigidaire", src: "/legacy/assets/20260219113639417_4c98e2c0-9bdf-44df-a77c-ba1c1b925c6b.webp" },
  { slug: "electrolux", name: "Electrolux", src: "/legacy/assets/20260219113650949_9117c0ba-17db-4b9b-8db3-e60ab7419862.png" },
  { slug: "miele", name: "Miele", src: "/legacy/assets/20260219113703127_85f7e5f4-33f5-4202-b179-a3d4ae8e58fb.webp" },
  { slug: "samsung", name: "Samsung", src: "/legacy/assets/20260219113709840_b4e05997-39c8-4407-9e17-06e779d9818f.png" },
]

function Brands() {
  return (
    <section id="BrandsWeRepair" className="brands-v2">
      <div className="container">
        <div className="top">
          <h2>Brands We Repair</h2>
          <p className="brands-v2-sub">From everyday kitchen and laundry brands to high-end built-in appliances.</p>
        </div>

        <div className="bottom">
          <div className="brands-v2-logos">
            {LOGO_BRANDS.map((brand) => (
              <a className="brands-v2-logo" href={`/brands/${brand.slug}`} key={brand.slug}>
                <img alt={`${brand.name} appliance repair`} height={60} loading="lazy" src={brand.src} width={160} />
              </a>
            ))}
          </div>

          <div className="brands-v2-luxury">
            <span className="brands-v2-label">Luxury &amp; Premium Brands</span>
            <div className="brands-v2-names">
              {LUXURY_BRAND_NAMES.map((brand) => (
                <a className="brands-v2-name" href={`/brands/${brand.slug}`} key={brand.slug}>
                  {brand.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Brands
