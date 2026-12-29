import { Download } from 'lucide-react';
import { KadambLogo } from './Logo';

interface FooterProps {
  onSelectCategory: (categoryId: string) => void;
  onDownloadCatalogue: () => void;
}

export function Footer({ onSelectCategory, onDownloadCatalogue }: FooterProps) {
  const openCategory = (categoryId: string) => {
    onSelectCategory(categoryId);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <KadambLogo />
            <p style={{ marginTop: '16px', fontSize: '13.5px', maxWidth: '320px' }}>
              A dedicated B2B furniture, heritage almirah, and decorative lighting atelier serving
              architects, boutique hospitality, and design showrooms across India and abroad.
            </p>
            <button
              type="button"
              onClick={onDownloadCatalogue}
              className="btn btn-gold-outline btn-sm"
              style={{ marginTop: '16px' }}
            >
              <Download size={14} color="#8f6b28" />
              Download Catalogue PDF
            </button>
          </div>

          <div>
            <h4 className="footer-heading">Tables &amp; Chairs</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('tables')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Bedside &amp; Lamp Tables
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('tables')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Dining &amp; Coffee Tables
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('tables')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Console &amp; Study Tables
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('chairs')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Dining &amp; Lounge Chairs
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Beds, Almirahs &amp; Lamps</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('beds')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  King &amp; Queen Size Beds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('almirahs')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Heritage Wooden Almirahs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('lamps')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Chandeliers &amp; Pendants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openCategory('lamps')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Alabaster &amp; Floor Lamps
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Trade &amp; Craft</h4>
            <ul className="footer-links">
              <li>
                <a href="#manufacturing-facility">Manufacturing Facility</a>
              </li>
              <li>
                <a href="#comfort-splendor">Comfort &amp; Splendor</a>
              </li>
              <li>
                <a href="#craft-details">Craftsmanship &amp; B2B Specs</a>
              </li>
              <li>
                <a href="#trade-enquiry">Architects &amp; Hospitality</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} The Kadamb B2B Atelier. Informative Trade Portal.</span>
          <span>No Online Retail Pricing • Trade &amp; Wholesale Enquiries Only</span>
        </div>
      </div>
    </footer>
  );
}
