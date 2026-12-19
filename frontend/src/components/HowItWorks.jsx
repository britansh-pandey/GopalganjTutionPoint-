import { Sparkles } from 'lucide-react';
import { HOW_IT_WORKS } from '../data/content';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="process-section">
      <div className="container">
        <div className="section-eyebrow">
          <Sparkles size={13} />
          <span>THE GURUKULDIRECT METHOD</span>
        </div>
        <h2 className="section-title">
          From First Call to <span className="serif-accent">Focused Mastery</span> in 3 Steps
        </h2>
        <p className="section-subtitle">
          A rigorous, parent-first mentorship process designed for academic accountability and
          complete peace of mind at home.
        </p>

        <div className="process-grid">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="process-card">
              <div className="process-step">{item.step}</div>
              <h3 className="process-title">{item.title}</h3>
              <p className="process-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
