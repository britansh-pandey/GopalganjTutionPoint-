import {
  CalendarCheck,
  GraduationCap,
  Home,
  LayoutDashboard,
  LogOut,
  Users,
} from 'lucide-react';
import { useState } from 'react';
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
  const { name, email, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="portal-shell">
      <aside className="portal-sidebar">
        <div>
          <Link to="/" className="brand" style={{ padding: 0 }}>
            <div className="brand-icon" aria-hidden="true">
              <GraduationCap size={20} />
            </div>
            <div className="brand-text">
              <span className="brand-title">{CONTACT_INFO.brandName}</span>
              <span className="brand-subtitle">Admin Portal</span>
            </div>
          </Link>

          <nav className="portal-nav" aria-label="Admin Navigation">
            {ADMIN_TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={`portal-nav-btn ${activeTab === id ? 'active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <Icon size={17} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="portal-sidebar-footer">
          <div className="user-session-pill">
            <span>{name || 'Admin'}</span>
            <span className="role-badge">{role}</span>
          </div>
          <Link to="/" className="btn-session-link">
            <Home size={14} />
            <span>Public Site</span>
          </Link>
          <button type="button" className="btn-session-link" onClick={handleLogout}>
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="portal-main">
        <div className="portal-header">
          <div>
            <h1 className="portal-title">
              {activeTab === 'inquiries' ? 'Parent Inquiries Pipeline' : 'Admin Dashboard'}
            </h1>
            <p className="portal-subtitle">Signed in as {email || 'admin@gurukuldirect.in'}</p>
          </div>
        </div>

        {activeTab === 'inquiries' ? (
          <ParentPipeline />
        ) : (
          <div className="portal-card">
            <h2 style={{ fontSize: 18, marginBottom: 8 }}>
              {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
              This Admin workspace tab is ready for the next phase.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
