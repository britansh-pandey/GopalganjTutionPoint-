import { Lock, Zap } from 'lucide-react';
import { useState } from 'react';
import { GRADE_BOARD_OPTIONS } from '../data/content';
import { createDemoBooking } from '../services/api';

export default function BookingBanner() {
  const [gradeBoard, setGradeBoard] = useState(GRADE_BOARD_OPTIONS[0]);
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setFeedback({ type: 'error', text: 'Please enter a valid 10-digit WhatsApp/Mobile number.' });
      return;
    }
    if (!locality.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your locality or pincode.' });
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const res = await createDemoBooking({
        gradeBoard,
        parentPhone: cleanedPhone,
        locality: locality.trim(),
      });
      setFeedback({
        type: 'success',
        text:
          res.message ||
          `Demo request #${res.id || 'confirmed'} received! Our concierge will match your tutor within 2 hours.`,
      });
      setPhone('');
      setLocality('');
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        <div className="booking-banner">
          <div>
            <div className="limited-pill">
              <Zap size={13} fill="#fde68a" color="#fde68a" />
              <span>SPECIAL BATCH: NAVODAYA, CHS &amp; SAINIK SCHOOL</span>
            </div>
            <h2 className="booking-title">
              Book your <span className="serif-accent" style={{ color: '#fbbf24' }}>3 Days Free Demo</span> classes today.
            </h2>
            <p className="booking-subtitle">
              Mon–Sat classes in Maths, Science, Social Studies &amp; English with Weekly Test on
              Sunday. Only 20 students per batch. One-time registration fee: ₹200.
            </p>
          </div>

          <form className="booking-form-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="gradeBoard" className="form-label">
                Student Grade &amp; Board
              </label>
              <select
                id="gradeBoard"
                className="form-control"
                value={gradeBoard}
                onChange={(e) => setGradeBoard(e.target.value)}
              >
                {GRADE_BOARD_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="parentPhone" className="form-label">
                Parent&apos;s WhatsApp / Mobile Number
              </label>
              <div className="phone-input-group">
                <div className="phone-prefix">
                  <small>IN</small>
                  <span>+91</span>
                </div>
                <input
                  id="parentPhone"
                  type="tel"
                  className="phone-input"
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  maxLength={14}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="locality" className="form-label">
                Locality / Pincode
              </label>
              <input
                id="locality"
                type="text"
                className="form-control"
                placeholder="e.g. Gopalganj, Ward 14, Thawe Road"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn-gold btn-submit-full"
              disabled={loading}
            >
              <span>{loading ? 'Booking Demo...' : 'Book 3 Days Free Demo'}</span>
              <Zap size={16} />
            </button>

            {feedback && (
              <div className={`form-feedback ${feedback.type}`}>{feedback.text}</div>
            )}

            <div className="form-note">
              <Lock size={12} />
              <span>100% Confidential • No spam calls</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
