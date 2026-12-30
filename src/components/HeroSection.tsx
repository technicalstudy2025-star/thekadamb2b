import { ArrowDownRight, Download, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onDownloadCatalogue: () => void;
}

export function HeroSection({ onDownloadCatalogue }: HeroSectionProps) {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-offer-badge">
            <Sparkles size={13} />
            <span>Seasonal Trade Privilege — Bulk &amp; Project Discounts</span>
          </div>

          <h1 className="hero-title">
            Architectural Woodcraft{' '}
            <span className="hero-title-accent">&amp; Luminous Interiors</span> for Modern Spaces
          </h1>

          <p className="hero-desc">
            Curated solid Sheesham, seasoned teak, heritage almirahs, and handcrafted decorative
            lighting built for luxury hotels, interior architects, resorts, and flagship retail
            showrooms — strictly informative catalogue with zero online retail pricing.
          </p>

          <div className="hero-offer-card" aria-label="Volume Discount Slabs">
            <div className="offer-tier">
              <span className="offer-tier-label">Studio &amp; Boutique</span>
              <span className="offer-tier-value">Up to 25% Off</span>
              <span className="offer-tier-note">Architect &amp; Designer Slab</span>
            </div>
            <div className="offer-tier">
              <span className="offer-tier-label">Hospitality Bulk</span>
              <span className="offer-tier-value">Up to 32% Off</span>
              <span className="offer-tier-note">Multi-Suite Volume Offer</span>
            </div>
            <div className="offer-tier">
              <span className="offer-tier-label">Custom Turnkey</span>
              <span className="offer-tier-value">Up to 38% Off</span>
              <span className="offer-tier-note">Wholesale Contract Tier</span>
            </div>
          </div>

          <div className="hero-actions">
            <button type="button" onClick={onDownloadCatalogue} className="btn btn-gold">
              <Download size={15} />
              Download Catalogue
            </button>
            <a href="#category-slider" className="btn btn-gold-outline">
              Explore Divisions
              <ArrowDownRight size={15} />
            </a>
          </div>
        </div>

        <div className="hero-gallery">
          <div className="hero-main-frame">
            <img
              src="/images/hero-showroom.jpg"
              alt="Sunlit luxury showroom featuring solid wood coffee table, linen seating, and brass chandelier"
            />
            <div className="hero-frame-tag">
              <span>2026–27 Collection</span>
              Furniture, Heritage Almirahs &amp; Architectural Lamps
            </div>
          </div>

          <div className="hero-side-stack">
            <div className="hero-side-frame">
              <img
                src="/images/cat-almirah.jpg"
                alt="Handcrafted solid wood and fluted glass heritage almirah"
              />
              <div className="hero-frame-tag">
                <span>Shekhawati Craft</span>
                Heritage Almirahs
              </div>
            </div>
            <div className="hero-side-frame">
              <img
                src="/images/prod-chandelier.jpg"
                alt="Brushed brass and fluted frosted glass chandelier"
              />
              <div className="hero-frame-tag">
                <span>Luminous Edit</span>
                Brass Chandeliers
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
