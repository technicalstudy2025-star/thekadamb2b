import { Building2, Compass, Download, Layers, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface EditorialDetailsProps {
  onDownloadCatalogue: () => void;
}

export function EditorialDetails({ onDownloadCatalogue }: EditorialDetailsProps) {
  return (
    <>
      {/* Comfort & Splendor Section (inspired by fromshekhawati.com) */}
      <section id="comfort-splendor" className="section section-white">
        <div className="container split-grid">
          <div className="split-media">
            <img
              src="/images/cat-comfort-splendor.jpg"
              alt="Comfort and Splendor solid wood living suite with handcrafted sofa, coffee table and brass lamp"
              loading="lazy"
            />
          </div>

          <div>
            <p className="eyebrow">Signature Line — Shekhawati Heritage</p>
            <h2 className="section-heading">Comfort &amp; Splendor Suites</h2>
            <p className="section-subtitle">
              Rooted in traditional Jodhpur and Shekhawati woodworking, our Comfort &amp; Splendor
              division pairs sustainable solid Sheesham and mango timber with breathable natural
              linens, carved almirahs, and bedside lamp tables tailored for boutique hotels and
              curated residences.
            </p>

            <ul className="detail-list">
              <li>
                <strong>Kiln-Dried Hardwoods</strong>
                Seasoned Sheesham, Burmese-grade teak &amp; sustainable mango timber.
              </li>
              <li>
                <strong>Heritage Almirahs &amp; Storage</strong>
                Double-door wooden wardrobes, fluted glass cabinets &amp; brass hardware.
              </li>
              <li>
                <strong>Custom Upholstery &amp; Polish</strong>
                Natural matte wax, honey teak, walnut stain &amp; raw oatmeal weaves.
              </li>
              <li>
                <strong>Matched Room Suites</strong>
                Coordinated beds, nightstands, lamp tables &amp; lounge seating sets.
              </li>
            </ul>

            <button type="button" onClick={onDownloadCatalogue} className="btn btn-gold-outline">
              <Download size={15} color="#8f6b28" />
              Get Comfort &amp; Splendor Catalogue
            </button>
          </div>
        </div>
      </section>

      {/* Architectural Lighting & White Teak-Inspired Section */}
      <section className="section section-grey">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Architectural &amp; Decorative Lighting</p>
            <h2 className="section-heading">Chandeliers, Alabaster Lamps &amp; Brass Accents</h2>
            <p className="section-subtitle">
              Designed for warm hospitality lobbies, luxury dining spaces, and quiet bedroom
              suites — our lighting division merges handblown frosted opal glass, solid alabaster
              stone bases, and satin-brushed gold frames.
            </p>

            <ul className="detail-list">
              <li>
                <strong>Tiered &amp; Linear Chandeliers</strong>
                Double-height lobby fixtures and dining pendants in brushed brass.
              </li>
              <li>
                <strong>Table &amp; Bedside Lamps</strong>
                Alabaster, ceramic, and turned-wood bases with linen drum shades.
              </li>
              <li>
                <strong>Floor &amp; Wall Sconces</strong>
                Architectural hallway sconces and slender reading floor lamps.
              </li>
              <li>
                <strong>Project Voltage Ready</strong>
                Warm 2700K–3000K dimmable configurations for hospitality specs.
              </li>
            </ul>

            <a href="#trade-enquiry" className="btn btn-primary">
              Request Lighting Lookbook
              <ArrowUpRight size={15} color="#d7be84" />
            </a>
          </div>

          <div className="split-media">
            <img
              src="/images/cat-lamps.jpg"
              alt="Brushed brass chandelier, travertine console, alabaster table lamp and slender floor lamp"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Complete B2B Craftsmanship & Trade Details */}
      <section id="craft-details" className="section section-white">
        <div className="container">
          <div className="split-grid" style={{ marginBottom: '44px' }}>
            <div>
              <p className="eyebrow">Inside The Kadamb Atelier</p>
              <h2 className="section-heading">
                Built Exclusively for B2B Volume, Quality &amp; Custom Scale
              </h2>
              <p className="section-subtitle">
                Unlike retail storefronts, The Kadamb operates as a direct manufacturing and
                curation partner. Every order is backed by timber moisture calibration, joinery
                quality inspection, and protective export-grade crating across India and global
                destinations.
              </p>
            </div>
            <div className="split-media">
              <img
                src="/images/craft-atelier.jpg"
                alt="The Kadamb atelier workbench with solid wood samples, brass hardware, and linen swatches"
                loading="lazy"
              />
            </div>
          </div>

          <div className="pillars-grid">
            <div className="pillar-card">
              <div className="pillar-icon">
                <Compass size={19} />
              </div>
              <h3 className="pillar-title">Custom Sizing &amp; Finishes</h3>
              <p className="pillar-desc">
                Adapt dimensions, wood stains, brass tones, and upholstery swatches to match your
                exact floor plans and interior moodboards.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <Building2 size={19} />
              </div>
              <h3 className="pillar-title">Hospitality &amp; Retail Supply</h3>
              <p className="pillar-desc">
                Dedicated production batches for boutique hotels, resorts, corporate lounges, and
                multi-city furniture retail showrooms.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <Layers size={19} />
              </div>
              <h3 className="pillar-title">Single-Source Curation</h3>
              <p className="pillar-desc">
                Source tables, chairs, beds, heritage almirahs, and decorative lamps under one
                unified finish standard and dispatch schedule.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <ShieldCheck size={19} />
              </div>
              <h3 className="pillar-title">Export-Grade Packaging</h3>
              <p className="pillar-desc">
                Multi-layer foam, edge guards, and seasoned timber crating ensure damage-free pan-India
                and international freight delivery.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
