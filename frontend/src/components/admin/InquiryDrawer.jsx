import { Phone, Save, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const STATUS_OPTIONS = [
  { value: 'NEW', label: 'New' },
  { value: 'DEMO_SCHEDULED', label: 'Demo Scheduled' },
  { value: 'ENROLLED', label: 'Enrolled' },
  { value: 'CLOSED', label: 'Closed' },
];

export default function InquiryDrawer({
  isOpen,
  inquiry,
  onClose,
  onSaveNotes,
  onChangeStatus,
  onCreate,
}) {
  const isCreate = !inquiry;

  const [form, setForm] = useState({
    parentName: '',
    phone: '',
    studentGrade: '',
    subjects: '',
    pinCode: '',
    preferredTiming: '',
    status: 'NEW',
    notes: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (inquiry) {
      setForm({
        parentName: inquiry.parentName || '',
        phone: inquiry.phone || '',
        studentGrade: inquiry.studentGrade || '',
        subjects: inquiry.subjects || '',
        pinCode: inquiry.pinCode || '',
        preferredTiming: inquiry.preferredTiming || '',
        status: inquiry.status || 'NEW',
        notes: inquiry.notes || '',
      });
    } else {
      setForm({
        parentName: '',
        phone: '',
        studentGrade: 'Class 10 — CBSE Board',
        subjects: '',
        pinCode: '',
        preferredTiming: 'Evening 5-7 PM',
        status: 'NEW',
        notes: '',
      });
    }
    setError('');
  }, [isOpen, inquiry]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isCreate) {
      const cleanedPhone = form.phone.replace(/\D/g, '');
      if (!form.parentName.trim()) {
        setError('Parent name is required.');
        return;
      }
      if (cleanedPhone.length < 10) {
        setError('Please enter a valid 10-digit phone number.');
        return;
      }
      setSaving(true);
      try {
        await onCreate({ ...form, phone: cleanedPhone });
        onClose();
      } catch (err) {
        setError(err.message);
      } finally {
        setSaving(false);
      }
      return;
    }

    setSaving(true);
    try {
      if (form.status !== inquiry.status) {
        await onChangeStatus(inquiry.id, form.status);
      }
      if (form.notes !== (inquiry.notes || '')) {
        await onSaveNotes(inquiry.id, form.notes);
      }
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2 className="drawer-title">
              {isCreate ? 'Add Parent Inquiry' : `Inquiry #${inquiry.id}`}
            </h2>
            <p className="drawer-sub">
              {isCreate
                ? 'Manually record a new lead into the pipeline.'
                : `${inquiry.parentName || 'Parent'} • ${inquiry.studentGrade || ''}`}
            </p>
          </div>
          <button type="button" className="modal-close" style={{ position: 'static' }} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form className="drawer-body" onSubmit={handleSubmit}>
          {error && <div className="form-feedback error" style={{ marginBottom: 14 }}>{error}</div>}

          {!isCreate && inquiry.phone && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
              <a
                href={`tel:+91${inquiry.phone}`}
                className="drawer-call-pill"
                style={{ marginBottom: 0 }}
              >
                <Phone size={14} />
                <span>Call +91 {inquiry.phone}</span>
              </a>
              {inquiry.status === 'NEW' && (
                <button
                  type="button"
                  className="btn-gold"
                  style={{ padding: '7px 14px', fontSize: 12.5, borderRadius: 999 }}
                  disabled={saving}
                  onClick={async () => {
                    setSaving(true);
                    setError('');
                    try {
                      await onChangeStatus(inquiry.id, 'DEMO_SCHEDULED', inquiry);
                      onClose();
                    } catch (err) {
                      setError(err.message);
                    } finally {
                      setSaving(false);
                    }
                  }}
                >
                  Schedule Demo
                </button>
              )}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="inqStage" className="form-label">Pipeline Stage</label>
            <select
              id="inqStage"
              className="form-control"
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="inqParent" className="form-label">Parent Name</label>
            <input
              id="inqParent"
              type="text"
              className="form-control"
              value={form.parentName}
              disabled={!isCreate}
              placeholder="e.g. Rajesh Verma"
              onChange={(e) => setForm((f) => ({ ...f, parentName: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label htmlFor="inqPhone" className="form-label">Phone / WhatsApp</label>
            <input
              id="inqPhone"
              type="tel"
              className="form-control"
              value={form.phone}
              disabled={!isCreate}
              placeholder="10-digit mobile number"
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
            />
          </div>

          <div className="modal-row-2">
            <div className="form-group">
              <label htmlFor="inqGrade" className="form-label">Student Grade</label>
              <input
                id="inqGrade"
                type="text"
                className="form-control"
                value={form.studentGrade}
                disabled={!isCreate}
                placeholder="Class 10 — CBSE"
                onChange={(e) => setForm((f) => ({ ...f, studentGrade: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label htmlFor="inqPin" className="form-label">Pin Code / Locality</label>
              <input
                id="inqPin"
                type="text"
                className="form-control"
                value={form.pinCode}
                disabled={!isCreate}
                placeholder="841428"
                onChange={(e) => setForm((f) => ({ ...f, pinCode: e.target.value }))}
              />
            </div>
          </div>

          <div className="modal-row-2">
            <div className="form-group">
              <label htmlFor="inqSubjects" className="form-label">Subjects</label>
              <input
                id="inqSubjects"
                type="text"
                className="form-control"
                value={form.subjects}
                disabled={!isCreate}
                placeholder="Maths, Science"
                onChange={(e) => setForm((f) => ({ ...f, subjects: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label htmlFor="inqTiming" className="form-label">Preferred Timing</label>
              <input
                id="inqTiming"
                type="text"
                className="form-control"
                value={form.preferredTiming}
                disabled={!isCreate}
                placeholder="Evening 5-7 PM"
                onChange={(e) => setForm((f) => ({ ...f, preferredTiming: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="inqNotes" className="form-label">Internal Admin Notes</label>
            <textarea
              id="inqNotes"
              className="form-control drawer-textarea"
              rows={4}
              placeholder="Call summary, demo feedback, tutor preference..."
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
          </div>

          <button type="submit" className="btn-gold btn-submit-full" disabled={saving}>
            <Save size={15} />
            <span>{saving ? 'Saving...' : isCreate ? 'Create Lead' : 'Save Changes'}</span>
          </button>
        </form>
      </aside>
    </div>
  );
}
