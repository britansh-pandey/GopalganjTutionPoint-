import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CURRICULUM_BOARDS } from '../data/content';

export default function CurriculumPage() {
  const navigate = useNavigate();

  return (
    <section className="page-section">
      <div className="container">
        <div className="section-eyebrow">
          <BookOpen size={13} />
          <span>CURRICULUM &amp; BOARDS</span>
        </div>
        <h1 className="section-title">
          Tailored Mastery Across <span className="serif-accent">Every Major Board</span>
        </h1>
        <p className="section-subtitle">
          From NCERT fundamentals to IB rubrics and early NEET/JEE foundations, every tutor is
          vetted specifically for your child&apos;s board and grade level.
        </p>

        <div className="curriculum-grid">
          {CURRICULUM_BOARDS.map((board) => (
            <div key={board.id} className="curriculum-card">
              <div>
                <div className="curriculum-card-header">
                  <h2 className="curriculum-card-title">{board.label}</h2>
                  <span className="curriculum-card-badge">{board.badge}</span>
                </div>
                <p className="curriculum-card-desc">{board.description}</p>
                <div className="curriculum-subjects-list">
                  {board.subjects.map((subject) => (
                    <div key={subject} className="curriculum-subject-row">
                      <CheckCircle2 size={15} color="#059669" />
                      <span>{subject}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn-gold curriculum-cta"
                onClick={() => navigate('/book-demo')}
              >
                <span>Book {board.label} Demo</span>
                <ArrowRight size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
