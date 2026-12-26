import {
  AlertCircle,
  Archive,
  Calendar,
  CalendarCheck,
  Check,
  GraduationCap,
  LayoutGrid,
  Link2,
  List,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Plus,
  Search,
  TrendingUp,
  UserPlus,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import InquiryDrawer from '../../components/admin/InquiryDrawer';
import {
  createParentInquiry,
  getParentInquiries,
  updateInquiryNotes,
  updateInquiryStatus,
} from '../../services/api';

const COLUMNS = [
  {
    id: 'NEW',
    label: 'New',
    dotClass: 'new',
    emptyIcon: UserPlus,
    emptyTitle: 'No new inquiries',
    emptyHint: 'Add a lead or share your form',
    emptyCta: '+ Add Lead',
  },
  {
    id: 'DEMO_SCHEDULED',
    label: 'Demo Scheduled',
    dotClass: 'demo_scheduled',
    emptyIcon: Calendar,
    emptyTitle: 'No demos scheduled',
    emptyHint: 'Click Schedule Demo on a new lead',
  },
  {
    id: 'ENROLLED',
    label: 'Enrolled',
    dotClass: 'enrolled',
    emptyIcon: GraduationCap,
    emptyTitle: 'No students enrolled yet',
    emptyHint: 'Move converted leads here to track batches',
  },
  {
    id: 'CLOSED',
    label: 'Closed',
    dotClass: 'closed',
    emptyIcon: Archive,
    emptyTitle: 'No closed inquiries',
    emptyHint: 'Paused or lost leads will appear here',
  },
];

export default function ParentPipeline() {
  const [viewMode, setViewMode] = useState('kanban');
  const [inquiries, setInquiries] = useState([]);
  const [search, setSearch] = useState('');
  const [batchFilter, setBatchFilter] = useState('ALL');
  const [subjectFilter, setSubjectFilter] = useState('ALL');
  const [areaFilter, setAreaFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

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

  const filterOptions = useMemo(() => {
    const batches = new Set();
    const subjects = new Set();
    const areas = new Set();
    inquiries.forEach((item) => {
      if (item.studentGrade) batches.add(item.studentGrade);
      if (item.subjects) subjects.add(item.subjects);
      if (item.pinCode) areas.add(item.pinCode);
    });
    return {
      batches: Array.from(batches),
      subjects: Array.from(subjects),
      areas: Array.from(areas),
    };
  }, [inquiries]);

  const filteredInquiries = useMemo(
    () =>
      inquiries.filter((item) => {
        if (batchFilter !== 'ALL' && item.studentGrade !== batchFilter) return false;
        if (subjectFilter !== 'ALL' && item.subjects !== subjectFilter) return false;
        if (areaFilter !== 'ALL' && item.pinCode !== areaFilter) return false;
        return true;
      }),
    [inquiries, batchFilter, subjectFilter, areaFilter]
  );

  const stats = useMemo(() => {
    const total = inquiries.length;
    const demos = inquiries.filter((i) => i.status === 'DEMO_SCHEDULED').length;
    const enrolled = inquiries.filter((i) => i.status === 'ENROLLED').length;
    const pending = inquiries.filter((i) => i.status === 'NEW').length;
    const conversion = total > 0 && enrolled > 0 ? `${Math.round((enrolled / total) * 100)}%` : '—';
    return { total, demos, enrolled, pending, conversion };
  }, [inquiries]);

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

  const handleCopyFormLink = () => {
    const url = `${window.location.origin}/book-demo`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="pipeline-wrap">
      {/* KPI Summary Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Total Inquiries</div>
            <div className="kpi-value">{stats.total}</div>
            <div className="kpi-sub">
              {stats.total === 0 ? 'Ready to capture leads' : 'Across all pipeline stages'}
            </div>
          </div>
          <div className="kpi-icon amber">
            <MessageSquare size={18} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Demos This Week</div>
            <div className="kpi-value">{stats.demos}</div>
            <div className="kpi-sub">
              {stats.demos === 0 ? 'No demos booked' : `${stats.demos} scheduled`}
            </div>
          </div>
          <div className="kpi-icon amber">
            <CalendarCheck size={18} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Conversion Rate</div>
            <div className="kpi-value">{stats.conversion}</div>
            <div className="kpi-sub">
              {stats.enrolled === 0 ? 'Unlocks after first enroll' : `${stats.enrolled} enrolled`}
            </div>
          </div>
          <div className="kpi-icon amber">
            <TrendingUp size={18} />
          </div>
        </div>

        <div className="kpi-card">
          <div>
            <div className="kpi-label">Pending Follow-up</div>
            <div className="kpi-value">{stats.pending}</div>
            <div className={`kpi-sub ${stats.pending === 0 ? 'ok' : 'warn'}`}>
              {stats.pending === 0 ? 'All caught up!' : 'Requires action today'}
            </div>
          </div>
          <div className="kpi-icon amber">
            <AlertCircle size={18} />
          </div>
        </div>
      </div>

      {/* Filter & View Toolbar */}
      <div className="pipeline-toolbar">
        <div className="pipeline-filters">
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

          <select
            className="filter-select"
            value={batchFilter}
            onChange={(e) => setBatchFilter(e.target.value)}
          >
            <option value="ALL">All Batches</option>
            {filterOptions.batches.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
          >
            <option value="ALL">Subject</option>
            {filterOptions.subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
          >
            <option value="ALL">Area</option>
            {filterOptions.areas.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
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

      {/* Quick Start Bar (shown when empty) */}
      {!loading && inquiries.length === 0 && (
        <div className="quickstart-bar">
          <span className="quickstart-label">Quick start:</span>
          <button type="button" className="quickstart-chip" onClick={handleOpenCreate}>
            <Plus size={14} />
            <span>Add first lead</span>
          </button>
          <button type="button" className="quickstart-chip" onClick={handleCopyFormLink}>
            {copiedLink ? <Check size={14} /> : <Link2 size={14} />}
            <span>{copiedLink ? 'Link copied!' : 'Copy inquiry form link'}</span>
          </button>
        </div>
      )}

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
            const colItems = filteredInquiries.filter((item) => item.status === col.id);
            const EmptyIcon = col.emptyIcon;
            return (
              <div key={col.id} className="kanban-column">
                <div className="kanban-col-header">
                  <span className="kanban-col-title-wrap">
                    <span className={`kanban-dot ${col.dotClass}`} />
                    <span className="kanban-col-title">{col.label}</span>
                  </span>
                  <span className="kanban-col-count">{colItems.length}</span>
                </div>

                <div className="kanban-col-body">
                  {colItems.length === 0 ? (
                    <div className="kanban-empty-card">
                      <div className={`kanban-empty-icon ${col.dotClass}`}>
                        <EmptyIcon size={20} />
                      </div>
                      <div className="kanban-empty-title">{col.emptyTitle}</div>
                      <div className="kanban-empty-hint">{col.emptyHint}</div>
                      {col.emptyCta && (
                        <button
                          type="button"
                          className="kanban-empty-cta"
                          onClick={handleOpenCreate}
                        >
                          {col.emptyCta}
                        </button>
                      )}
                    </div>
                  ) : (
                    <>
                      {colItems.map((item) => (
                        <div
                          key={item.id}
                          className={`kanban-card accent-${col.dotClass}`}
                          onClick={() => handleOpenEdit(item)}
                        >
                          <div className="kanban-card-top">
                            <strong className="kanban-card-name">
                              {item.parentName || 'Parent Inquiry'}
                            </strong>
                            <span className={`status-pill ${col.dotClass}`}>
                              {col.label}
                            </span>
                          </div>

                          <div className="kanban-chips">
                            <span className="kanban-tag">{item.studentGrade || 'Grade TBD'}</span>
                            {item.subjects && <span className="kanban-tag">{item.subjects}</span>}
                          </div>

                          <div className="kanban-card-foot">
                            <span className="kanban-pin">
                              <MapPin size={12} />
                              {item.pinCode || 'Gopalganj'} • {item.preferredTiming || 'Flexible'}
                            </span>
                          </div>

                          <div
                            className="kanban-quick-actions"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <a
                              href={`tel:+91${item.phone}`}
                              className="kanban-action-btn"
                              aria-label="Call parent"
                            >
                              <Phone size={13} />
                              <span>Call</span>
                            </a>
                            {item.status === 'NEW' ? (
                              <button
                                type="button"
                                className="kanban-action-btn whatsapp"
                                onClick={() => handleChangeStatus(item.id, 'DEMO_SCHEDULED', item)}
                              >
                                <MessageCircle size={13} />
                                <span>Schedule</span>
                              </button>
                            ) : (
                              <a
                                href={`https://wa.me/91${item.phone}`}
                                target="_blank"
                                rel="noreferrer"
                                className="kanban-action-btn whatsapp"
                                aria-label="WhatsApp parent"
                              >
                                <MessageCircle size={13} />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        className="kanban-drop-add"
                        onClick={handleOpenCreate}
                      >
                        + Add lead
                      </button>
                    </>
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
                <th>Grade / Batch</th>
                <th>Subjects</th>
                <th>Area / Pin</th>
                <th>Timing</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    No parent inquiries found.
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((item) => (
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
