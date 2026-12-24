import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  UserCheck,
} from 'lucide-react';
import founderImg from '../assets/founder-sanjeev.jpg';
import { CONTACT_INFO, FOUNDER_PROFILE } from '../data/content';

export default function FounderSection({ onBookDemo }) {
  return (
    <section id="founder" className="founder-section">
      <div className="container">
        <div className="founder-header">
          <div>
            <div className="founder-badge">
              <CheckCircle2 size={14} />
              <span>{FOUNDER_PROFILE.badge}</span>
            </div>
            <h2 className="section-title">{FOUNDER_PROFILE.sectionTitle}</h2>
            <p className="section-subtitle">{FOUNDER_PROFILE.sectionSubtitle}</p>
          </div>

          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-pill"
          >
            <MessageCircle size={16} color="#0f5132" />
            <span>WhatsApp: {CONTACT_INFO.phoneRaw}</span>
          </a>
        </div>

        <div className="founder-card">
          <div className="founder-photo-col">
            <img
              src={founderImg}
              alt={`${FOUNDER_PROFILE.name} - ${FOUNDER_PROFILE.role}`}
              className="founder-photo"
            />

            <div className="founder-verified-pill">
              <CheckCircle2 size={15} color="#34d399" />
              <span>Verified Lead Mentor</span>
            </div>

            <div className="founder-exp-card">
              <div className="exp-left">
                <div className="exp-icon">
                  <Award size={18} />
                </div>
                <div>
                  <div className="exp-title">{FOUNDER_PROFILE.experience}</div>
                  <div className="exp-sub">{FOUNDER_PROFILE.experienceSub}</div>
                </div>
              </div>
              <span className="exp-rating">★ {FOUNDER_PROFILE.rating}</span>
            </div>
          </div>

          <div className="founder-info-col">
            <div>
              <div className="founder-eyebrow">{FOUNDER_PROFILE.eyebrow}</div>
              <h3 className="founder-name">{FOUNDER_PROFILE.name}</h3>
              <div className="founder-role">{FOUNDER_PROFILE.role}</div>

              <blockquote className="founder-quote">{FOUNDER_PROFILE.quote}</blockquote>
              <p className="founder-bio">{FOUNDER_PROFILE.bio}</p>

              <div className="specialities-label">MENTORSHIP COVERAGE &amp; SPECIALITIES:</div>
              <div className="specialities-tags">
                {FOUNDER_PROFILE.specialities.map((tag) => (
                  <span key={tag.text} className={`spec-tag ${tag.tone}`}>
                    {tag.text}
                  </span>
                ))}
              </div>

              <div className="founder-highlights">
                {FOUNDER_PROFILE.highlights.map((item) => (
                  <div key={item.title} className="highlight-box">
                    <div className="highlight-title">
                      {item.icon === 'user' ? (
                        <UserCheck size={16} color="#b47712" />
                      ) : (
                        <Clock size={16} color="#0b1224" />
                      )}
                      <span>{item.title}</span>
                    </div>
                    <p className="highlight-desc">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="founder-location">
                <MapPin size={16} color="#b47712" />
                <span>
                  Available for Home Visits &amp; In-Person Tutoring in{' '}
                  <strong>{FOUNDER_PROFILE.availability}</strong>
                </span>
              </div>
            </div>

            <div className="founder-footer">
              <div>
                <div className="trial-label">One-Time Registration: ₹200</div>
                <div className="trial-price">3 Days Free Demo Classes</div>
              </div>

              <div className="founder-cta-group">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp {CONTACT_INFO.phoneRaw}</span>
                </a>
                <button type="button" className="btn-gold" onClick={onBookDemo}>
                  <span>Book a Demo</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
