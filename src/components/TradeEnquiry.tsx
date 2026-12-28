import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Send, ShieldCheck } from 'lucide-react';
import { recordAndCheckBurstLimit } from '../utils/botShield';

export function TradeEnquiry() {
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
    category: 'Full B2B Catalogue (All Divisions)',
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

    // Silent honeypot trap for automated spam bots
    if (honeypot.trim() !== '') {
      setSubmitted(true);
      return;
    }

    // Silent human interaction & timing guard (zero math quizzes)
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
    <section id="trade-enquiry" className="section section-white">
      <div className="container enquiry-grid">
        <div>
          <p className="eyebrow">Architects, Designers &amp; Wholesale Buyers</p>
          <h2 className="section-heading">Partner With The Kadamb Trade Desk</h2>
          <p className="section-subtitle">
            We do not retail online. Share your project category, bulk quantity estimate, or
            customisation brief to receive our B2B trade rate card, timber swatch kit, and bulk
            volume discount slab directly from our trade coordinators.
          </p>

          <div className="enquiry-info-box">
            <div className="enquiry-info-row">
              <strong>Trade Desk Email</strong>
              trade@thekadamb.com
            </div>
            <div className="enquiry-info-row">
              <strong>Manufacturing &amp; Craft Hubs</strong>
              Jodhpur &amp; Shekhawati Atelier (Woodcraft) • Moradabad &amp; Jaipur (Brass Lighting)
            </div>
            <div className="enquiry-info-row">
              <strong>Automated Traffic Protection</strong>
              Continuous flood requests &amp; bot scrapers are blocked automatically per IP
            </div>
          </div>
        </div>

        <div className="enquiry-form">
          {submitted ? (
            <div className="enquiry-success" role="status">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <CheckCircle2 size={20} color="#8f6b28" />
                <strong style={{ fontSize: '18px' }}>Trade Enquiry Recorded</strong>
              </div>
              <p style={{ margin: '0 0 14px 0', fontSize: '14px', color: 'var(--ink-grey)' }}>
                Thank you, {formData.name || 'Partner'}. Our B2B trade desk has noted your interest
                in <strong>{formData.category}</strong> for{' '}
                <strong>{formData.company || 'your firm'}</strong>.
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
              {/* Invisible honeypot trap for automated spam bots */}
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
                <label htmlFor="website_url">Leave empty</label>
                <input
                  id="website_url"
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
                  <label htmlFor="b2b-name">Contact Name</label>
                  <input
                    id="b2b-name"
                    type="text"
                    required
                    placeholder="e.g. Aarav Mehta"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="b2b-company">Company / Studio Name</label>
                  <input
                    id="b2b-company"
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
                  <label htmlFor="b2b-role">Partner Type</label>
                  <select
                    id="b2b-role"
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
                  <label htmlFor="b2b-category">Primary Category Interest</label>
                  <select
                    id="b2b-category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    <option>Full B2B Catalogue (All Divisions)</option>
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
                  <label htmlFor="b2b-email">Business Email</label>
                  <input
                    id="b2b-email"
                    type="email"
                    required
                    placeholder="procurement@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="b2b-city">City / Country</label>
                  <input
                    id="b2b-city"
                    type="text"
                    required
                    placeholder="e.g. Jaipur / Mumbai / Dubai"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="b2b-notes">Project Scope &amp; Volume Notes</label>
                <textarea
                  id="b2b-notes"
                  rows={3}
                  placeholder="Share room count, timber finish preference, or custom dimensions..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>

              <div className="bot-shield-notice">
                <ShieldCheck size={17} color="#2f6638" />
                <span>
                  Automatic flood &amp; bot guard enabled — no puzzle or calculation required.
                </span>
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
                {submitting ? 'Submitting...' : 'Request B2B Trade Quote & Swatches'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
