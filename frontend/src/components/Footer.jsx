import { Clock, GraduationCap, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, FOOTER_COLUMNS } from '../data/content';

export default function Footer({ onRequestCallback }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <div className="brand-icon" aria-hidden="true">
                <GraduationCap size={20} />
              </div>
              <div className="brand-text">
                <span className="brand-title">{CONTACT_INFO.brandName}</span>
                <span className="brand-subtitle">{CONTACT_INFO.tagline}</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              Gopalganj&apos;s premier home tuition &amp; personalized academic mentorship network (
              {CONTACT_INFO.handle}) pairing expert educators with discerning families for
              conceptual clarity and board exam excellence.
            </p>
            <span className="footer-verified-badge">
              <ShieldCheck size={14} />
              <span>100% Police &amp; Degree Verified</span>
            </span>
          </div>

          <div>
            <div className="footer-col-title">Coverage Hubs</div>
            <ul className="footer-list">
              {FOOTER_COLUMNS.coverageHubs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Curriculum Specialities</div>
            <ul className="footer-list">
              {FOOTER_COLUMNS.curriculumSpecialities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Institutional Safety</div>
            <ul className="footer-list">
              {FOOTER_COLUMNS.institutionalSafety.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Concierge Desk</div>
            <div className="concierge-item">
              <Phone size={15} color="#fbbf24" />
              <span>{CONTACT_INFO.phoneDisplay}</span>
            </div>
            <div className="concierge-item">
              <MapPin size={15} color="#fbbf24" />
              <span>{CONTACT_INFO.location}</span>
            </div>
            <div className="concierge-item">
              <Clock size={15} color="#fbbf24" />
              <span>{CONTACT_INFO.hours}</span>
            </div>
            <button type="button" className="btn-navy" onClick={onRequestCallback}>
              Request Callback
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © 2025 {CONTACT_INFO.brandName} ({CONTACT_INFO.handle}). All rights reserved. Academic
            integrity and student excellence guaranteed.
          </div>
          <div className="footer-legal">
            <a href="#top">Child Safety Charter</a>
            <a href="#top">Privacy Policy</a>
            <a href="#top">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
