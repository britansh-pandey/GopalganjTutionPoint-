import { X } from 'lucide-react';
import { useState } from 'react';
import { createCallbackRequest, submitTeacherApplication } from '../services/api';

export default function InquiryModal({ mode, onClose }) {
  const isTeacher = mode === 'teacher';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  if (!mode) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setFeedback({ type: 'error', text: 'Please enter your full name.' });
      return;
    }
    if (cleanedPhone.length < 10) {
      setFeedback({ type: 'error', text: 'Please enter a valid 10-digit mobile number.' });
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      if (isTeacher) {
        const res = await submitTeacherApplication({
          fullName: name.trim(),
          phone: cleanedPhone,
          subjectsAndQualification: details.trim() || 'All Subjects',
        });
        setFeedback({
          type: 'success',
          text: res.message || 'Teacher application submitted! Our academic team will contact you.',
        });
      } else {
        const res = await createCallbackRequest({
          parentName: name.trim(),
          phone: cleanedPhone,
          preferredTimeOrNotes: details.trim() || 'Anytime',
        });
        setFeedback({
          type: 'success',
          text: res.message || 'Callback scheduled! Our concierge desk will call you shortly.',
        });
      }
      setName('');
      setPhone('');
      setDetails('');
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
          <X size={18} />
        </button>

        <h3 className="modal-title">
          {isTeacher ? 'Join as a Verified Mentor' : 'Request a Free Callback'}
        </h3>
        <p className="modal-sub">
          {isTeacher
            ? 'Apply to teach with Perfect House of Learning (Coaching Institute + Home Tuition).'
            : 'Leave your details and our academic concierge will call you back within 15 minutes.'}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="modalName" className="form-label">
              {isTeacher ? 'Full Name' : "Parent's Name"}
            </label>
            <input
              id="modalName"
              type="text"
              className="form-control"
              placeholder={isTeacher ? 'e.g. Ankit Sharma' : 'e.g. Rajesh Verma'}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="modalPhone" className="form-label">
              WhatsApp / Mobile Number
            </label>
            <input
              id="modalPhone"
              type="tel"
              className="form-control"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={14}
            />
          </div>

          <div className="form-group">
            <label htmlFor="modalDetails" className="form-label">
              {isTeacher ? 'Subjects, Classes & Qualification' : 'Student Class & Preferred Time'}
            </label>
            <input
              id="modalDetails"
              type="text"
              className="form-control"
              placeholder={
                isTeacher
                  ? 'e.g. M.Sc. Maths, Classes 9-12 CBSE'
                  : 'e.g. Class 10 CBSE, Evening 5-7 PM'
              }
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-gold btn-submit-full" disabled={loading}>
            {loading
              ? 'Submitting...'
              : isTeacher
                ? 'Submit Educator Application'
                : 'Schedule Free Callback'}
          </button>

          {feedback && (
            <div className={`form-feedback ${feedback.type}`}>{feedback.text}</div>
          )}
        </form>
      </div>
    </div>
  );
}
