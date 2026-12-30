import { Download, FileText } from 'lucide-react';

interface CatalogueBannerProps {
  onDownloadCatalogue: () => void;
}

export function CatalogueBanner({ onDownloadCatalogue }: CatalogueBannerProps) {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="catalogue-banner">
          <div>
            <p className="eyebrow">2026–27 Digital Catalogue Edition</p>
            <h2 className="section-heading">Download The Kadamb Master Catalogue</h2>
            <p className="section-subtitle">
              Access our complete category index — Tables (Bedside, Dining, Coffee, Console,
              Study), Chairs, King &amp; Queen Beds, Heritage Almirahs, and Decorative Lamps —
              prepared cleanly for client presentations and project procurement teams.
            </p>
          </div>

          <div className="catalogue-banner-actions">
            <button type="button" onClick={onDownloadCatalogue} className="btn btn-gold">
              <Download size={16} />
              Download PDF Catalogue
            </button>
            <span className="catalogue-meta">
              <FileText
                size={13}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
              />
              Instant PDF Download • Informative Catalogue Edition (No Retail Prices)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
