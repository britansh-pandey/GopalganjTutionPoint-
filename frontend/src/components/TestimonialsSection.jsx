import { Quote } from 'lucide-react';
import { PARENT_TESTIMONIALS } from '../data/content';

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-eyebrow">
          <Quote size={13} />
          <span>VERIFIED PARENT OUTCOMES</span>
        </div>
        <h2 className="section-title">
          Real Progress, <span className="serif-accent">Measurable</span> Confidence
        </h2>
        <p className="section-subtitle">
          Hear from families across Gopalganj who switched from crowded coaching centres to
          dedicated 1-on-1 home mentorship.
        </p>

        <div className="testimonials-grid">
          {PARENT_TESTIMONIALS.map((item) => (
            <div key={item.name} className="testimonial-card">
              <div>
                <span className="testimonial-result">{item.result}</span>
                <p className="testimonial-quote" style={{ marginTop: '14px' }}>
                  “{item.quote}”
                </p>
              </div>
              <div>
                <div className="testimonial-author">{item.name}</div>
                <div className="testimonial-meta">{item.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
