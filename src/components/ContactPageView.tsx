import { ArrowLeft, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';
import { TradeEnquiry } from './TradeEnquiry';

interface ContactPageViewProps {
  onBackHome: () => void;
}

export function ContactPageView({ onBackHome }: ContactPageViewProps) {
  return (
    <main>
      <section className="category-page-hero">
        <div className="container">
          <div className="breadcrumb-bar">
            <button type="button" onClick={onBackHome} className="btn btn-view-all">
              <ArrowLeft size={14} color="#b68d40" />
              Back to Homepage
            </button>

            <div className="breadcrumb-trail" aria-label="Breadcrumb">
              <span>Home</span>
              <span>/</span>
              <strong>Contact</strong>
            </div>
          </div>

          <div className="category-hero-split">
            <div>
              <p className="eyebrow">Showroom &amp; Manufacturing Office</p>
              <h1 className="hero-title" style={{ fontSize: 'clamp(34px, 4vw, 50px)' }}>
                Visit or Contact The Kadamb
              </h1>
              <p className="hero-desc">
                Connect directly with our Mahendragarh facility and design coordinators for custom
                furniture dimensions, timber &amp; brass swatch kits, bulk volume enquiries, and
                catalogue details.
              </p>

              <div className="contact-quick-cards">
                <div className="contact-quick-item">
                  <MapPin size={17} color="#8f6b28" />
                  <div>
                    <strong>Address</strong>
                    <span>{CONTACT_INFO.address}</span>
                  </div>
                </div>
                <div className="contact-quick-item">
                  <Phone size={17} color="#8f6b28" />
                  <div>
                    <strong>Phone / WhatsApp</strong>
                    <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
                  </div>
                </div>
                <div className="contact-quick-item">
                  <Mail size={17} color="#8f6b28" />
                  <div>
                    <strong>Email</strong>
                    <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                  </div>
                </div>
              </div>

              <div className="hero-actions" style={{ marginTop: '22px' }}>
                <a
                  href={CONTACT_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Open in Google Maps
                  <ExternalLink size={14} />
                </a>
                <a href={CONTACT_INFO.phoneHref} className="btn btn-gold-outline">
                  Call {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact-hero-map-frame">
              <iframe
                title="The Kadamb Map Location — Satnali-Loharu Road, Dist. Mahendragarh, Haryana"
                src={CONTACT_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <TradeEnquiry sectionId="contact-page-form" tone="white" />
    </main>
  );
}
