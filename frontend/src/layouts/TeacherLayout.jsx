import { BookOpen, Calendar, GraduationCap, Home, LogOut, Users } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CONTACT_INFO } from '../data/content';

const TEACHER_TABS = [
  { id: 'overview', label: 'My Students', icon: Users },
  { id: 'schedule', label: 'Class Schedule', icon: Calendar },
  { id: 'syllabus', label: 'Lesson Plans', icon: BookOpen },
];

export default function TeacherLayout() {
  const [activeTab, setActiveTab] = useState('overview');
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
              <span className="brand-subtitle">Teacher Portal</span>
            </div>
          </Link>

          <nav className="portal-nav" aria-label="Teacher Navigation">
            {TEACHER_TABS.map(({ id, label, icon: Icon }) => (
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
            <span>{name || 'Teacher'}</span>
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
            <h1 className="portal-title">Teacher Dashboard</h1>
            <p className="portal-subtitle">Signed in as {email || 'teacher@gurukuldirect.in'}</p>
          </div>
        </div>

        <div className="portal-card">
          <h2 style={{ fontSize: 18, marginBottom: 8 }}>
            {TEACHER_TABS.find((t) => t.id === activeTab)?.label}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            Your Teacher portal shell is ready for assigned students, session logs, and lesson
            updates.
          </p>
        </div>
      </main>
    </div>
  );
}
