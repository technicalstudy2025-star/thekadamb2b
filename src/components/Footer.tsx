import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';
import { KadambLogo } from './Logo';

interface FooterProps {
  onSelectCategory: (categoryId: string) => void;
  onNavigateHome: (sectionId?: string) => void;
  onOpenContactPage: () => void;
  onDownloadCatalogue: () => void;
}

export function Footer({
  onSelectCategory,
  onNavigateHome,
  onOpenContactPage,
  onDownloadCatalogue,
}: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <KadambLogo size="lg" />
            <p style={{ marginTop: '16px', fontSize: '13.5px', maxWidth: '340px' }}>
              A handcrafted furniture, heritage almirah, and architectural lighting atelier serving
              interior architects, boutique hospitality, and curated residences across India and
              abroad.
            </p>
            <div className="footer-contact-list">
              <div>
                <MapPin size={14} color="#8f6b28" />
                <span>{CONTACT_INFO.address}</span>
              </div>
              <div>
                <Phone size={14} color="#8f6b28" />
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
              </div>
              <div>
                <Mail size={14} color="#8f6b28" />
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </div>
            </div>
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
                  onClick={() => onSelectCategory('tables')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Bedside &amp; Lamp Tables
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('tables')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Dining &amp; Coffee Tables
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('tables')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Console &amp; Study Tables
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('chairs')}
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
                  onClick={() => onSelectCategory('beds')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  King &amp; Queen Size Beds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('almirahs')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Heritage Wooden Almirahs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('lamps')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Chandeliers &amp; Pendants
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('lamps')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Alabaster &amp; Floor Lamps
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Atelier &amp; Contact</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('interior-design')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Interior Design &amp; Kitchens
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('manufacturing-facility')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Manufacturing Facility
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('comfort-splendor')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Comfort &amp; Splendor
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateHome('craft-details')}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Craftsmanship &amp; Specs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContactPage}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', fontSize: 'inherit' }}
                >
                  Contact &amp; Location Map
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} The Kadamb Atelier. Informative Catalogue Portal.</span>
          <span>No Online Retail Pricing • {CONTACT_INFO.phoneDisplay}</span>
        </div>
      </div>
    </footer>
  );
}
