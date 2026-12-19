import { Award, CheckCircle2, GraduationCap, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { submitTeacherApplication } from '../services/api';

const MENTOR_PERKS = [
  'Consistent 1-on-1 home mentorship placements in Gopalganj & Metro Hubs',
  'Guaranteed on-time monthly payouts & transparent parent matching',
  'Structured lesson plans, weekly assessment templates & academic backing',
];

export default function JoinTeacherPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [subjects, setSubjects] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!fullName.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your full name.' });
      return;
    }
    if (cleanedPhone.length < 10) {
      setFeedback({ type: 'error', text: 'Please enter a valid 10-digit WhatsApp/Mobile number.' });
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const res = await submitTeacherApplication({
        fullName: fullName.trim(),
        phone: cleanedPhone,
        subjectsAndQualification: subjects.trim() || 'All Subjects',
      });
      setFeedback({
        type: 'success',
        text:
          res.message ||
          'Application received! Our academic panel will schedule your verification call.',
      });
      setFullName('');
      setPhone('');
      setSubjects('');
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="teacher-grid">
          <div>
            <div className="section-eyebrow">
              <GraduationCap size={14} />
              <span>EDUCATOR RECRUITMENT</span>
            </div>
            <h1 className="section-title">
              Join the Top 1% of <span className="serif-accent">Verified Mentors</span>
            </h1>
            <p className="section-subtitle" style={{ marginBottom: '24px' }}>
              Partner with Gopalganj Tutor Point (Perfect House of Learning) to mentor dedicated
              students 1-on-1 with full institutional support.
            </p>

            <div className="teacher-perks-list">
              {MENTOR_PERKS.map((perk) => (
                <div key={perk} className="teacher-perk-item">
                  <CheckCircle2 size={18} color="#059669" style={{ flexShrink: 0 }} />
                  <span>{perk}</span>
                </div>
              ))}
            </div>

            <div className="teacher-trust-badges">
              <span className="footer-verified-badge" style={{ background: '#dcfce7', color: '#166534' }}>
                <ShieldCheck size={14} />
                <span>ID &amp; Degree Audited</span>
              </span>
              <span className="footer-verified-badge" style={{ background: '#fef3c7', color: '#92400e' }}>
                <Award size={14} />
                <span>6+ Years Academic Legacy</span>
              </span>
            </div>
          </div>

          <form className="teacher-form-card" onSubmit={handleSubmit}>
            <h2 className="modal-title">Educator Application</h2>
            <p className="modal-sub">
              Submit your details to begin our 3-step academic &amp; background verification.
            </p>

            <div className="form-group">
              <label htmlFor="teacherName" className="form-label">
                Full Name
              </label>
              <input
                id="teacherName"
                type="text"
                className="form-control"
                placeholder="e.g. Ankit Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="teacherPhone" className="form-label">
                WhatsApp / Mobile Number
              </label>
              <input
                id="teacherPhone"
                type="tel"
                className="form-control"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={14}
              />
            </div>

            <div className="form-group">
              <label htmlFor="teacherSubjects" className="form-label">
                Subjects, Classes &amp; Highest Qualification
              </label>
              <input
                id="teacherSubjects"
                type="text"
                className="form-control"
                placeholder="e.g. M.Sc. Mathematics, Classes 9–12 CBSE"
                value={subjects}
                onChange={(e) => setSubjects(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-gold btn-submit-full" disabled={loading}>
              {loading ? 'Submitting Application...' : 'Submit Educator Application'}
            </button>

            {feedback && (
              <div className={`form-feedback ${feedback.type}`}>{feedback.text}</div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
