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
  Trash2,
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
    emptyHint: 'Click Schedule on a new lead',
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

export default function ParentPipeline({ addLeadTrigger = 0 }) {
  const [viewMode, setViewMode] = useState('kanban');
  const [activeStage, setActiveStage] = useState('NEW');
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

  useEffect(() => {
    if (addLeadTrigger > 0) {
      setSelectedInquiry(null);
      setDrawerOpen(true);
    }
  }, [addLeadTrigger]);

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

  const renderColumnContent = (col, colItems) => {
    const EmptyIcon = col.emptyIcon;
    if (colItems.length === 0) {
      return (
        <div className="adm-empty-card">
          <div className={`adm-empty-icon ${col.dotClass}`}>
            <EmptyIcon size={22} />
          </div>
          <div className="adm-empty-title">{col.emptyTitle}</div>
          <div className="adm-empty-hint">{col.emptyHint}</div>
          {col.emptyCta && (
            <button type="button" className="adm-empty-cta" onClick={handleOpenCreate}>
              {col.emptyCta}
            </button>
          )}
        </div>
      );
    }

    return (
      <div className="adm-cards-list">
        {colItems.map((item) => (
          <div
            key={item.id}
            className={`adm-lead-card accent-${col.dotClass}`}
            onClick={() => handleOpenEdit(item)}
          >
            <div className="adm-lead-top">
              <strong className="adm-lead-name">{item.parentName || 'Parent Inquiry'}</strong>
              <span className={`adm-status-pill ${col.dotClass}`}>{col.label}</span>
            </div>

            <div className="adm-lead-tags">
              <span className="adm-lead-tag">{item.studentGrade || 'Grade TBD'}</span>
              {item.subjects && <span className="adm-lead-tag">{item.subjects}</span>}
            </div>

            <div className="adm-lead-meta">
              <MapPin size={12} />
              <span>
                {item.pinCode || 'Gopalganj'} • {item.preferredTiming || 'Flexible'}
              </span>
            </div>

            <div className="adm-lead-actions" onClick={(e) => e.stopPropagation()}>
              <a href={`tel:+91${item.phone}`} className="adm-lead-btn" aria-label="Call parent">
                <Phone size={13} />
                <span>Call</span>
              </a>
              {item.status === 'NEW' ? (
                <button
                  type="button"
                  className="adm-lead-btn whatsapp"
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
                  className="adm-lead-btn whatsapp"
                  aria-label="WhatsApp parent"
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
              )}
              {(item.status === 'NEW' || item.status === 'DEMO_SCHEDULED') && (
                <button
                  type="button"
                  className="adm-lead-btn remove"
                  onClick={() => handleChangeStatus(item.id, 'CLOSED', item)}
                >
                  <Trash2 size={13} />
                  <span>Remove Lead</span>
                </button>
              )}
            </div>
          </div>
        ))}

        <button type="button" className="adm-inline-add" onClick={handleOpenCreate}>
          + Add lead
        </button>
      </div>
    );
  };

  const activeCol = COLUMNS.find((c) => c.id === activeStage) || COLUMNS[0];
  const activeColItems = filteredInquiries.filter((item) => item.status === activeCol.id);

  return (
    <div className="adm-pipeline">
      {/* KPI Grid: 2x2 on Mobile, 4 Columns on Desktop */}
      <section className="adm-kpi-grid" aria-label="Pipeline metrics">
        <div className="adm-kpi-card">
          <div className="adm-kpi-info">
            <div className="adm-kpi-label">Total Inquiries</div>
            <div className="adm-kpi-value">{stats.total}</div>
            <div className="adm-kpi-sub">
              {stats.total === 0 ? 'Ready to capture leads' : 'Across all pipeline stages'}
            </div>
          </div>
          <div className="adm-kpi-icon">
            <MessageSquare size={18} />
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-info">
            <div className="adm-kpi-label">Demos This Week</div>
            <div className="adm-kpi-value">{stats.demos}</div>
            <div className="adm-kpi-sub">
              {stats.demos === 0 ? 'No demos booked' : `${stats.demos} scheduled`}
            </div>
          </div>
          <div className="adm-kpi-icon">
            <CalendarCheck size={18} />
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-info">
            <div className="adm-kpi-label">Conversion Rate</div>
            <div className="adm-kpi-value">{stats.conversion}</div>
            <div className="adm-kpi-sub">
              {stats.enrolled === 0 ? 'Unlocks after first enroll' : `${stats.enrolled} enrolled`}
            </div>
          </div>
          <div className="adm-kpi-icon">
            <TrendingUp size={18} />
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-info">
            <div className="adm-kpi-label">Pending Follow-up</div>
            <div className="adm-kpi-value">{stats.pending}</div>
            <div className={`adm-kpi-sub ${stats.pending === 0 ? 'ok' : 'warn'}`}>
              {stats.pending === 0 ? 'All caught up!' : 'Requires action today'}
            </div>
          </div>
          <div className="adm-kpi-icon">
            <AlertCircle size={18} />
          </div>
        </div>
      </section>

      {/* Search, Filters & View Toggle */}
      <div className="adm-toolbar">
        <div className="adm-search-wrap">
          <Search size={16} className="adm-search-icon" />
          <input
            type="text"
            className="adm-search-input"
            placeholder="Search parent, phone, grade, or pincode..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="adm-controls-row">
          <div className="adm-filters-scroll">
            <select
              className="adm-filter-select"
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
            >
              <option value="ALL">All Batches</option>
              {filterOptions.batches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              className="adm-filter-select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="ALL">Subject</option>
              {filterOptions.subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              className="adm-filter-select"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
            >
              <option value="ALL">Area</option>
              {filterOptions.areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div className="adm-view-toggle" role="group" aria-label="View mode">
            <button
              type="button"
              className={`adm-toggle-btn ${viewMode === 'kanban' ? 'active' : ''}`}
              onClick={() => setViewMode('kanban')}
            >
              <LayoutGrid size={14} />
              <span>Kanban</span>
            </button>
            <button
              type="button"
              className={`adm-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
            >
              <List size={14} />
              <span>Table</span>
            </button>
          </div>

          <button type="button" className="adm-desktop-add-btn" onClick={handleOpenCreate}>
            <Plus size={15} />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Quick Start Banner */}
      <div className="adm-quickstart">
        <span className="adm-quickstart-label">Quick start:</span>
        <button type="button" className="adm-quickstart-chip" onClick={handleOpenCreate}>
          <Plus size={13} />
          <span>Add first lead</span>
        </button>
        <button type="button" className="adm-quickstart-chip" onClick={handleCopyFormLink}>
          {copiedLink ? <Check size={13} /> : <Link2 size={13} />}
          <span>{copiedLink ? 'Link copied!' : 'Copy inquiry form link'}</span>
        </button>
      </div>

      {error && <div className="adm-error-box">{error}</div>}

      {loading ? (
        <div className="adm-card adm-loading">Loading parent inquiries...</div>
      ) : viewMode === 'kanban' ? (
        <>
          {/* Mobile Tabbed Stage View (< 1024px) */}
          <div className="adm-mobile-kanban">
            <div className="adm-stage-tabs" role="tablist" aria-label="Pipeline stages">
              {COLUMNS.map((col) => {
                const count = filteredInquiries.filter((i) => i.status === col.id).length;
                const isActive = activeStage === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`adm-stage-tab ${col.dotClass} ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveStage(col.id)}
                  >
                    <span className={`adm-dot ${col.dotClass}`} />
                    <span>{col.label}</span>
                    <span className="adm-tab-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="adm-mobile-stage-panel">
              {renderColumnContent(activeCol, activeColItems)}
            </div>
          </div>

          {/* Desktop 4-Column Kanban (>= 1024px) */}
          <div className="adm-desktop-kanban">
            {COLUMNS.map((col) => {
              const colItems = filteredInquiries.filter((i) => i.status === col.id);
              return (
                <div key={col.id} className="adm-kanban-col">
                  <div className="adm-kanban-col-head">
                    <span className="adm-col-title-wrap">
                      <span className={`adm-dot ${col.dotClass}`} />
                      <span className="adm-col-title">{col.label}</span>
                    </span>
                    <span className="adm-col-count">{colItems.length}</span>
                  </div>
                  <div className="adm-kanban-col-body">
                    {renderColumnContent(col, colItems)}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="adm-card adm-table-wrap">
          <table className="adm-table">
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
                  <td colSpan={7} className="adm-table-empty">
                    No parent inquiries found.
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((item) => (
                  <tr key={item.id} onClick={() => handleOpenEdit(item)}>
                    <td>
                      <strong>{item.parentName || 'Parent Inquiry'}</strong>
                    </td>
                    <td>+91 {item.phone}</td>
                    <td>{item.studentGrade || '—'}</td>
                    <td>{item.subjects || '—'}</td>
                    <td>{item.pinCode || '—'}</td>
                    <td>{item.preferredTiming || '—'}</td>
                    <td>
                      <span className={`adm-status-pill ${item.status?.toLowerCase()}`}>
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
