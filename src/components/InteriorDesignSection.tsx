import { ArrowUpRight, ChefHat, LampCeiling, LayoutGrid, PanelsTopLeft } from 'lucide-react';

interface InteriorDesignSectionProps {
  onDownloadCatalogue: () => void;
}

export function InteriorDesignSection({ onDownloadCatalogue }: InteriorDesignSectionProps) {
  return (
    <section id="interior-design" className="section section-grey">
      <div className="container">
        <div className="split-grid" style={{ marginBottom: '42px' }}>
          <div className="facility-photo-grid">
            <div className="facility-photo-main">
              <img
                src="/images/interior-modular-kitchen.jpg"
                alt="Custom modular kitchen with natural teak lower cabinetry, matte off-white uppers, limestone island and brass pendant lighting"
                loading="lazy"
              />
            </div>
            <div className="facility-photo-row">
              <div className="facility-photo-sub">
                <img
                  src="/images/interior-turnkey-suite.jpg"
                  alt="Open-plan architectural residence with timber wall paneling, dining suite and chandelier lighting"
                  loading="lazy"
                />
              </div>
              <div className="facility-photo-sub">
                <img
                  src="/images/cat-comfort-splendor.jpg"
                  alt="Coordinated living lounge with solid wood coffee table and warm lighting"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Spaces &amp; Spatial Architecture</p>
            <h2 className="section-heading">Interior Design &amp; Modular Kitchens</h2>
            <p className="section-subtitle">
              Beyond individual furniture and luminaires, The Kadamb partners with homeowners,
              architects, and hospitality developers to execute complete interior woodwork — uniting
              bespoke modular kitchens, floor-to-ceiling wardrobes, architectural lighting plans,
              and cohesive room styling under one unified finish palette.
            </p>

            <ul className="detail-list">
              <li>
                <strong>Modular Kitchens</strong>
                Fluted teak &amp; oak veneers, matte shutters, pantry almirahs &amp; island counters.
              </li>
              <li>
                <strong>Walk-In Wardrobes &amp; Panelling</strong>
                Custom sliding &amp; hinged armoires with integrated warm LED strips.
              </li>
              <li>
                <strong>Layered Lighting Design</strong>
                White Teak-inspired chandelier, pendant &amp; sconce placement per room.
              </li>
              <li>
                <strong>Turnkey Room Execution</strong>
                Coordinated living, dining, study &amp; master suite spatial layouts.
              </li>
            </ul>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-gold">
                Book Interior Consultation
                <ArrowUpRight size={15} />
              </a>
              <button
                type="button"
                onClick={onDownloadCatalogue}
                className="btn btn-gold-outline"
              >
                Download Lookbook PDF
              </button>
            </div>
          </div>
        </div>

        <div className="pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon">
              <ChefHat size={19} />
            </div>
            <h3 className="pillar-title">Modular Kitchen Suites</h3>
            <p className="pillar-desc">
              L-shaped, U-shaped, and island kitchen cabinetry engineered with solid hardwood
              fronts, moisture-resistant cores, and brushed brass hardware.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <PanelsTopLeft size={19} />
            </div>
            <h3 className="pillar-title">Wardrobes &amp; Wall Cladding</h3>
            <p className="pillar-desc">
              Fluted wood wall panels, TV consoles, crockery niches, and tailored heritage
              almirahs built to exact architectural elevations.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <LampCeiling size={19} />
            </div>
            <h3 className="pillar-title">Architectural Lighting Plan</h3>
            <p className="pillar-desc">
              Room-by-room chandelier, dining pendant, bedside lamp, and wall sconce layering for
              warm glare-free ambiance.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <LayoutGrid size={19} />
            </div>
            <h3 className="pillar-title">Living, Dining &amp; Bedrooms</h3>
            <p className="pillar-desc">
              Seamless furniture pairing across Comfort &amp; Splendor seating, dining tables,
              study desks, and King/Queen suites.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
