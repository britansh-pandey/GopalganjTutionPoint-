import {
  CalendarCheck,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CONTACT_INFO } from '../data/content';
import ParentPipeline from '../pages/admin/ParentPipeline';

const ADMIN_TABS = [
  { id: 'inquiries', label: 'Parent Inquiries', icon: CalendarCheck },
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'teachers', label: 'Teacher Applications', icon: Users },
];

export default function AdminLayout() {
  const [activeTab, setActiveTab] = useState('inquiries');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [addLeadTrigger, setAddLeadTrigger] = useState(0);
  const { name, email, role, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectTab = (id) => {
    setActiveTab(id);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    setDrawerOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="adm-shell">
      {/* Mobile / Tablet Sticky Dark Header (< 1024px) */}
      <header className="adm-mobile-header">
        <div className="adm-mobile-header-left">
          <button
            type="button"
            className="adm-menu-btn"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={22} />
          </button>

          <Link to="/" className="adm-brand" onClick={() => setDrawerOpen(false)}>
            <span className="adm-brand-badge" aria-hidden="true">
              <GraduationCap size={19} />
            </span>
            <span className="adm-brand-text">
              <span className="adm-brand-name">{CONTACT_INFO.brandName}</span>
              <span className="adm-brand-sub">ADMIN PORTAL</span>
            </span>
          </Link>
        </div>

        {activeTab === 'inquiries' && (
          <button
            type="button"
            className="adm-mobile-add-btn"
            onClick={() => setAddLeadTrigger((c) => c + 1)}
          >
            <Plus size={15} strokeWidth={2.5} />
            <span>Add Lead</span>
          </button>
        )}
      </header>

      {/* Mobile Drawer Backdrop */}
      {drawerOpen && (
        <div
          className="adm-backdrop"
          aria-hidden="true"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Sidebar (Fixed on Desktop >= 1024px, Slide-Over Drawer on Mobile) */}
      <aside className={`adm-sidebar ${drawerOpen ? 'open' : ''}`}>
        <div className="adm-sidebar-top">
          <div className="adm-sidebar-brand-row">
            <Link to="/" className="adm-brand" onClick={() => setDrawerOpen(false)}>
              <span className="adm-brand-badge" aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <span className="adm-brand-text">
                <span className="adm-brand-name">{CONTACT_INFO.brandName}</span>
                <span className="adm-brand-sub">ADMIN PORTAL</span>
              </span>
            </Link>

            <button
              type="button"
              className="adm-drawer-close"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <nav className="adm-nav" aria-label="Admin Navigation">
            {ADMIN_TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={`adm-nav-btn ${activeTab === id ? 'active' : ''}`}
                onClick={() => handleSelectTab(id)}
              >
                <Icon size={18} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="adm-sidebar-footer">
          <div className="adm-user-pill">
            <span className="adm-user-name">{name || 'Sanjeev Kumar Ray'}</span>
            <span className="adm-role-badge">{role || 'ADMIN'}</span>
          </div>
          <Link to="/" className="adm-footer-btn" onClick={() => setDrawerOpen(false)}>
            <Home size={15} />
            <span>Public Site</span>
          </Link>
          <button type="button" className="adm-footer-btn" onClick={handleLogout}>
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="adm-main">
        <div className="adm-page-header">
          <h1 className="adm-page-title">
            {activeTab === 'inquiries'
              ? 'Parent Inquiries Pipeline'
              : ADMIN_TABS.find((t) => t.id === activeTab)?.label || 'Admin Dashboard'}
          </h1>
          <p className="adm-page-subtitle">
            Signed in as {email || 'admin@gurukuldirect.in'}
          </p>
        </div>

        {activeTab === 'inquiries' ? (
          <ParentPipeline addLeadTrigger={addLeadTrigger} />
        ) : (
          <div className="adm-card">
            <h2 className="adm-placeholder-title">
              {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
            </h2>
            <p className="adm-placeholder-text">
              This Admin workspace tab is ready for the next phase.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
