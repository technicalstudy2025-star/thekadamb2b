import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';
import { recordAndCheckBurstLimit } from '../utils/botShield';

interface TradeEnquiryProps {
  sectionId?: string;
  tone?: 'white' | 'grey';
}

export function TradeEnquiry({ sectionId = 'contact', tone = 'grey' }: TradeEnquiryProps) {
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const mountedAtRef = useRef<number>(Date.now());
  const interactionCountRef = useRef<number>(0);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    partnerType: 'Interior Architect / Studio',
    category: 'Full Catalogue (All Divisions)',
    city: '',
    email: '',
    notes: '',
  });

  useEffect(() => {
    const bump = () => {
      interactionCountRef.current += 1;
    };
    window.addEventListener('pointerdown', bump, { passive: true });
    window.addEventListener('keydown', bump, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', bump);
      window.removeEventListener('keydown', bump);
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }

    const elapsedMs = Date.now() - mountedAtRef.current;
    if (elapsedMs < 1200 || interactionCountRef.current < 1) {
      setErrorMsg('Automated instant submission blocked. Please try again naturally.');
      return;
    }

    if (recordAndCheckBurstLimit()) {
      setErrorMsg('Too many continuous requests detected from your session. Temporarily blocked.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/trade-enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          website_url: honeypot,
          dwellMs: elapsedMs,
        }),
      });

      if (response.status === 429 || response.status === 403) {
        setErrorMsg('Continuous high-rate or automated traffic from your IP has been blocked.');
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id={sectionId}
      className={`section ${tone === 'white' ? 'section-white' : 'section-grey'}`}
    >
      <div className="container">
        <div className="enquiry-grid">
          <div>
            <p className="eyebrow">Direct Studio, Hospitality &amp; Wholesale Desk</p>
            <h2 className="section-heading">Contact The Kadamb</h2>
            <p className="section-subtitle">
              We do not retail online. Reach out to visit our manufacturing facility, request wood
              and brass finish swatches, or receive volume discount slabs for your project.
            </p>

            <div className="enquiry-info-box">
              <div className="enquiry-info-row">
                <strong>
                  <MapPin
                    size={12}
                    style={{ display: 'inline', verticalAlign: '-1px', marginRight: '5px' }}
                  />
                  Factory &amp; Office Address
                </strong>
                {CONTACT_INFO.address}
              </div>
              <div className="enquiry-info-row">
                <strong>
                  <Phone
                    size={12}
                    style={{ display: 'inline', verticalAlign: '-1px', marginRight: '5px' }}
                  />
                  Phone &amp; WhatsApp
                </strong>
                <a href={CONTACT_INFO.phoneHref} className="contact-inline-link">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
              <div className="enquiry-info-row">
                <strong>
                  <Mail
                    size={12}
                    style={{ display: 'inline', verticalAlign: '-1px', marginRight: '5px' }}
                  />
                  Email Address
                </strong>
                <a href={`mailto:${CONTACT_INFO.email}`} className="contact-inline-link">
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="contact-map-card">
              <iframe
                title="The Kadamb Location Map — Mustil 92, Kila No. 1, 2, Village Satnali-Loharu Road, Dist. Mahendragarh, Haryana"
                src={CONTACT_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <div className="enquiry-form">
            {submitted ? (
              <div className="enquiry-success" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <CheckCircle2 size={20} color="#8f6b28" />
                  <strong style={{ fontSize: '18px' }}>Enquiry Recorded</strong>
                </div>
                <p style={{ margin: '0 0 14px 0', fontSize: '14px', color: 'var(--ink-grey)' }}>
                  Thank you, {formData.name || 'Partner'}. Our team has noted your interest in{' '}
                  <strong>{formData.category}</strong> for{' '}
                  <strong>{formData.company || 'your firm'}</strong>. For urgent support, call{' '}
                  {CONTACT_INFO.phoneDisplay}.
                </p>
                <button
                  type="button"
                  className="btn btn-gold-outline"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-9999px',
                    width: '1px',
                    height: '1px',
                    overflow: 'hidden',
                  }}
                >
                  <label htmlFor={`${sectionId}-website_url`}>Leave empty</label>
                  <input
                    id={`${sectionId}-website_url`}
                    name="website_url"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor={`${sectionId}-name`}>Contact Name</label>
                    <input
                      id={`${sectionId}-name`}
                      type="text"
                      required
                      placeholder="e.g. Aarav Mehta"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor={`${sectionId}-company`}>Company / Studio Name</label>
                    <input
                      id={`${sectionId}-company`}
                      type="text"
                      required
                      placeholder="e.g. Studio Aravalli"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor={`${sectionId}-role`}>Partner Type</label>
                    <select
                      id={`${sectionId}-role`}
                      value={formData.partnerType}
                      onChange={(e) => setFormData({ ...formData, partnerType: e.target.value })}
                    >
                      <option>Interior Architect / Studio</option>
                      <option>Hotel / Resort Procurement</option>
                      <option>Retail Furniture Showroom</option>
                      <option>Corporate / Turnkey Contractor</option>
                      <option>International Importer</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor={`${sectionId}-category`}>Primary Category Interest</label>
                    <select
                      id={`${sectionId}-category`}
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option>Full Catalogue (All Divisions)</option>
                      <option>Interior Design &amp; Modular Kitchens</option>
                      <option>Tables (Bedside, Dining, Coffee, Console, Study)</option>
                      <option>Chairs (Dining, Lounge, Accent, Study)</option>
                      <option>Beds (King Size, Queen Size, Poster, Storage)</option>
                      <option>Almirahs &amp; Heritage Wardrobes</option>
                      <option>Lamps, Chandeliers &amp; Architectural Lighting</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor={`${sectionId}-email`}>Business Email</label>
                    <input
                      id={`${sectionId}-email`}
                      type="email"
                      required
                      placeholder="procurement@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor={`${sectionId}-city`}>City / Country</label>
                    <input
                      id={`${sectionId}-city`}
                      type="text"
                      required
                      placeholder="e.g. Jaipur / Delhi / Haryana"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor={`${sectionId}-notes`}>Project Scope &amp; Volume Notes</label>
                  <textarea
                    id={`${sectionId}-notes`}
                    rows={4}
                    placeholder="Share room count, timber finish preference, or custom dimensions..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <div className="bot-shield-notice">
                  <ShieldCheck size={17} color="#2f6638" />
                  <span>Automatic IP flood &amp; bot guard enabled on form submissions.</span>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    style={{
                      margin: '0 0 14px 0',
                      fontSize: '13px',
                      color: '#9e2a2b',
                      fontWeight: 500,
                    }}
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-gold"
                  style={{ width: '100%' }}
                >
                  <Send size={15} />
                  {submitting ? 'Submitting...' : 'Request Quote, Swatches & Details'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
