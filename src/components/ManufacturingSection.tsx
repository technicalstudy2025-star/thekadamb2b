import { ArrowUpRight, CheckCircle2, Factory, Flame, Hammer, PackageCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export function ManufacturingSection() {
  return (
    <section id="manufacturing-facility" className="section section-white">
      <div className="container">
        <div className="split-grid" style={{ marginBottom: '42px' }}>
          <div>
            <p className="eyebrow">Production Infrastructure</p>
            <h2 className="section-heading">Our Manufacturing Facility</h2>
            <p className="section-subtitle">
              Anchored at {CONTACT_INFO.shortAddress} alongside our traditional Rajasthan and
              Moradabad craft hubs, our integrated manufacturing units deliver strict batch
              consistency across solid wood furniture, heritage almirahs, and decorative brass
              lighting.
            </p>

            <ul className="detail-list">
              <li>
                <strong>Dedicated Woodworking Units</strong>
                55,000+ sq. ft. machining, joinery &amp; hand-carving floor.
              </li>
              <li>
                <strong>In-House Brass &amp; Lighting Bay</strong>
                Metal spinning, casting, powder-coating &amp; voltage testing.
              </li>
              <li>
                <strong>Custom Contract Production</strong>
                Built-to-spec dimensions for multi-room hospitality rollouts.
              </li>
              <li>
                <strong>Rigorous Multi-Point QA</strong>
                Moisture calibration, finish inspection &amp; drop-tested crating.
              </li>
            </ul>

            <a href="#contact" className="btn btn-primary">
              Schedule Factory Visit / Sample Kit
              <ArrowUpRight size={15} color="#d7be84" />
            </a>
          </div>

          <div className="facility-photo-grid">
            <div className="facility-photo-main">
              <img
                src="/images/craft-atelier.jpg"
                alt="The Kadamb manufacturing atelier workbench showing timber finishes, brass lighting parts, and fabric swatches"
                loading="lazy"
              />
            </div>
            <div className="facility-photo-row">
              <div className="facility-photo-sub">
                <img
                  src="/images/cat-almirah.jpg"
                  alt="Finished solid wood almirah off the carpentry line"
                  loading="lazy"
                />
              </div>
              <div className="facility-photo-sub">
                <img
                  src="/images/prod-dining-table.jpg"
                  alt="Completed solid teak dining set inspected before dispatch"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon">
              <Flame size={19} />
            </div>
            <h3 className="pillar-title">Kiln Seasoning Chambers</h3>
            <p className="pillar-desc">
              Controlled steam and solar drying calibrates Sheesham, mango, and teak to 8%–10%
              moisture content to prevent warping across climates.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <Hammer size={19} />
            </div>
            <h3 className="pillar-title">CNC &amp; Artisan Joinery</h3>
            <p className="pillar-desc">
              Precision CNC milling combined with traditional mortise-tenon joinery and hand-carved
              Shekhawati details for heirloom durability.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <Factory size={19} />
            </div>
            <h3 className="pillar-title">Finishing &amp; Lighting Lab</h3>
            <p className="pillar-desc">
              Dust-free lacquer, natural wax, and brass patina bays alongside dedicated 2700K–3000K
              chandelier wiring &amp; burn-in test racks.
            </p>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <PackageCheck size={19} />
            </div>
            <h3 className="pillar-title">Export-Ready Packaging</h3>
            <p className="pillar-desc">
              Multi-density foam wrapping, corner armor, and ISPM-15 fumigated timber crates built
              for domestic fleet and container shipments.
            </p>
          </div>
        </div>

        <div className="facility-assurance-strip">
          <CheckCircle2 size={17} color="#8f6b28" />
          <span>
            Factory Address: {CONTACT_INFO.address} — Direct factory-grade finish consistency across
            Tables, Chairs, Beds, Almirahs &amp; Lamps.
          </span>
        </div>
      </div>
    </section>
  );
}
