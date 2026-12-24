import { LayoutGrid, List, MapPin, Plus, Search } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import InquiryDrawer from '../../components/admin/InquiryDrawer';
import {
  createParentInquiry,
  getParentInquiries,
  updateInquiryNotes,
  updateInquiryStatus,
} from '../../services/api';

const COLUMNS = [
  { id: 'NEW', label: 'New' },
  { id: 'DEMO_SCHEDULED', label: 'Demo Scheduled' },
  { id: 'ENROLLED', label: 'Enrolled' },
  { id: 'CLOSED', label: 'Closed' },
];

export default function ParentPipeline() {
  const [viewMode, setViewMode] = useState('kanban');
  const [inquiries, setInquiries] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getParentInquiries({ search });
      const rows = Array.isArray(res) ? res : res?.data || [];
      setInquiries(rows);
    } catch (err) {
      setError(err.message || 'Could not load parent inquiries.');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const handleOpenCreate = () => {
    setSelectedInquiry(null);
    setDrawerOpen(true);
  };

  const handleOpenEdit = (inquiry) => {
    setSelectedInquiry(inquiry);
    setDrawerOpen(true);
  };

  const handleCreate = async (data) => {
    await createParentInquiry(data);
    await loadInquiries();
  };

  const handleChangeStatus = async (id, status, inquiryItem) => {
    await updateInquiryStatus(id, status);
    if (status === 'DEMO_SCHEDULED' && inquiryItem?.phone) {
      const message = `Hello ${inquiryItem.parentName || 'Parent'}! From Perfect House of Learning (Coaching Institute + Home Tuition): Your 3 days free demo class for ${inquiryItem.studentGrade || 'tuition'}${inquiryItem.subjects ? ` (${inquiryItem.subjects})` : ''} has been scheduled. Preferred timing: ${inquiryItem.preferredTiming || 'Mon–Sat'}. Address: Opposite side of Kailash Hotel, beside Shiv Mandir, Gopalganj – 841428. Please reply to confirm!`;
      window.open(
        `https://wa.me/91${inquiryItem.phone}?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
    await loadInquiries();
  };

  const handleSaveNotes = async (id, notes) => {
    await updateInquiryNotes(id, notes);
    await loadInquiries();
  };

  return (
    <div className="pipeline-wrap">
      <div className="pipeline-toolbar">
        <div className="pipeline-search">
          <Search size={16} className="login-input-icon" />
          <input
            type="text"
            className="form-control login-input"
            placeholder="Search parent, phone, grade, or pincode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="pipeline-actions">
          <div className="view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'kanban' ? 'active' : ''}`}
              onClick={() => setViewMode('kanban')}
            >
              <LayoutGrid size={15} />
              <span>Kanban</span>
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
            >
              <List size={15} />
              <span>Table</span>
            </button>
          </div>

          <button type="button" className="btn-gold" onClick={handleOpenCreate}>
            <Plus size={15} />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="form-feedback error" style={{ marginBottom: 16 }}>
          {error}
        </div>
      )}

      {loading ? (
        <div className="portal-card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading parent inquiries...
        </div>
      ) : viewMode === 'kanban' ? (
        <div className="kanban-grid">
          {COLUMNS.map((col) => {
            const colItems = inquiries.filter((item) => item.status === col.id);
            return (
              <div key={col.id} className="kanban-column">
                <div className="kanban-col-header">
                  <span className="kanban-col-title">{col.label}</span>
                  <span className="kanban-col-count">{colItems.length}</span>
                </div>

                <div className="kanban-col-body">
                  {colItems.length === 0 ? (
                    <div className="kanban-empty">No leads</div>
                  ) : (
                    colItems.map((item) => (
                      <div
                        key={item.id}
                        className="kanban-card"
                        onClick={() => handleOpenEdit(item)}
                      >
                        <div className="kanban-card-top">
                          <strong className="kanban-card-name">
                            {item.parentName || 'Parent Inquiry'}
                          </strong>
                          <span className={`status-pill ${item.status?.toLowerCase()}`}>
                            {col.label}
                          </span>
                        </div>
                        <div className="kanban-card-meta">
                          <span>{item.studentGrade || 'Grade TBD'}</span>
                          {item.subjects && <span>• {item.subjects}</span>}
                        </div>
                        <div className="kanban-card-foot">
                          <span className="kanban-pin">
                            <MapPin size={12} />
                            {item.pinCode || 'Gopalganj'}
                          </span>
                          <span>{item.preferredTiming || 'Flexible'}</span>
                        </div>
                        {item.status === 'NEW' && (
                          <button
                            type="button"
                            className="btn-gold"
                            style={{ width: '100%', marginTop: 10, padding: '7px 10px', fontSize: 12 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleChangeStatus(item.id, 'DEMO_SCHEDULED', item);
                            }}
                          >
                            Schedule Demo →
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="portal-card table-scroll">
          <table className="pipeline-table">
            <thead>
              <tr>
                <th>Parent</th>
                <th>Phone</th>
                <th>Grade</th>
                <th>Subjects</th>
                <th>Pin Code</th>
                <th>Timing</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    No parent inquiries found.
                  </td>
                </tr>
              ) : (
                inquiries.map((item) => (
                  <tr key={item.id} onClick={() => handleOpenEdit(item)}>
                    <td><strong>{item.parentName || 'Parent Inquiry'}</strong></td>
                    <td>+91 {item.phone}</td>
                    <td>{item.studentGrade || '—'}</td>
                    <td>{item.subjects || '—'}</td>
                    <td>{item.pinCode || '—'}</td>
                    <td>{item.preferredTiming || '—'}</td>
                    <td>
                      <span className={`status-pill ${item.status?.toLowerCase()}`}>
                        {COLUMNS.find((c) => c.id === item.status)?.label || item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <InquiryDrawer
        isOpen={drawerOpen}
        inquiry={selectedInquiry}
        onClose={() => setDrawerOpen(false)}
        onCreate={handleCreate}
        onChangeStatus={handleChangeStatus}
        onSaveNotes={handleSaveNotes}
      />
    </div>
  );
}
