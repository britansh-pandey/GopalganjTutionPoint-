import { ArrowRight, PhoneCall, RefreshCw, ShieldCheck, Star, Target } from 'lucide-react';
import { useState } from 'react';
import heroTutorImg from '../assets/hero-tutor.jpg';
import { CURRICULUM_BOARDS, TRUST_PILLS } from '../data/content';

function TrustIcon({ type }) {
  if (type === 'shield') return <ShieldCheck size={17} className="trust-icon" />;
  if (type === 'target') return <Target size={17} className="trust-icon" />;
  return <RefreshCw size={17} className="trust-icon" />;
}

export default function Hero({ onBookDemo, onRequestCallback }) {
  const [selectedBoard, setSelectedBoard] = useState(CURRICULUM_BOARDS[0]);

  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <span className="live-dot" aria-hidden="true" />
            <span>Special Batch: Navodaya, CHS &amp; Sainik School Entrance Exams</span>
          </div>

          <h1 className="hero-title">
            Coaching Institute &amp;{' '}
            <span className="hero-title-accent serif-accent">Home Tuition</span> in Gopalganj
          </h1>

          <p className="hero-subtitle">
            Master Maths, Science, Social Studies &amp; English with Sanjeev Sir (B.Tech Mechanical
            Eng.). Mon–Sat classes, Weekly Test on Sunday, and only 20 students per batch.
          </p>

          <div className="hero-ctas">
            <button type="button" className="btn-gold btn-hero-primary" onClick={onBookDemo}>
              <span>Book 3 Days Free Demo</span>
              <ArrowRight size={17} />
            </button>
            <button type="button" className="btn-hero-secondary" onClick={onRequestCallback}>
              <PhoneCall size={17} color="#fbbf24" />
              <span>Request Free Callback</span>
            </button>
          </div>

          <div className="trust-row">
            {TRUST_PILLS.map((pill) => (
              <div key={pill.id} className="trust-card">
                <TrustIcon type={pill.icon} />
                <span>{pill.text}</span>
              </div>
            ))}
          </div>

          <div id="curriculum" className="board-explorer">
            <div className="board-selector-label">EXPLORE CURRICULUM &amp; BOARDS:</div>
            <div className="board-pills">
              {CURRICULUM_BOARDS.map((board) => (
                <button
                  key={board.id}
                  type="button"
                  className={`board-pill ${selectedBoard.id === board.id ? 'active' : ''}`}
                  onClick={() => setSelectedBoard(board)}
                >
                  {board.label}
                </button>
              ))}
            </div>
            <div className="board-preview">
              <p className="board-description">{selectedBoard.description}</p>
              <div className="board-subjects">
                {selectedBoard.subjects.map((subj) => (
                  <span key={subj} className="board-subject-chip">
                    {subj}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hero-photo-frame">
          <div className="hero-photo-wrap">
            <img
              src={heroTutorImg}
              alt="Verified home tutor mentoring a student at home"
              className="hero-photo"
            />

            <div className="hero-badge-top">
              <ShieldCheck size={18} color="#34d399" />
              <div>
                <div className="hero-badge-top-title">Child-Safe Protocol</div>
                <div className="hero-badge-top-sub">GPS-Audited Sessions</div>
              </div>
            </div>

            <div className="hero-badge-bottom">
              <div className="rating-left">
                <div className="rating-star-circle">
                  <Star size={16} fill="#d97706" color="#d97706" />
                </div>
                <div>
                  <div className="rating-score">4.95 / 5.0</div>
                  <div className="rating-sub">2,800+ Verified Parent Audits</div>
                </div>
              </div>

              <div className="alumni-badges" aria-label="Educator alumni">
                <span className="alumni-chip" style={{ background: '#1e3a8a' }}>
                  DU
                </span>
                <span className="alumni-chip" style={{ background: '#047857' }}>
                  IIT
                </span>
                <span className="alumni-chip" style={{ background: '#9a5b13' }}>
                  PU
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
