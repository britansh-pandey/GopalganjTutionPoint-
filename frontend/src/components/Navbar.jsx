import {
  BookOpen,
  CalendarCheck,
  Check,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Phone,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CONTACT_INFO } from '../data/content';

const NAV_ITEMS = [
  { to: '/founder', label: 'Meet The Founder', icon: UserCheck },
  { to: '/how-it-works', label: 'How It Works', icon: Sparkles },
  { to: '/curriculum', label: 'Curriculum & Boards', icon: BookOpen },
  { to: '/book-demo', label: 'Parents Inquiry', icon: CalendarCheck },
  { to: '/join-teacher', label: 'Join as a Teacher', icon: Users },
];

export default function Navbar({ onBookDemo }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { isAuthenticated, name, role, dashboardPath, logout } = useAuth();
  const navigate = useNavigate();

  const closeDrawer = () => setMobileOpen(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  const handlePhoneClick = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(CONTACT_INFO.phoneDisplay).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    closeDrawer();
    logout();
    navigate('/login');
  };

  return (
    <>
      <div className="mobile-topbar">
        <Link to="/" className="brand" onClick={closeDrawer}>
          <div className="brand-icon" aria-hidden="true">
            <GraduationCap size={20} />
          </div>
          <div className="brand-text">
            <span className="brand-title">{CONTACT_INFO.brandName}</span>
            <span className="brand-subtitle">{CONTACT_INFO.tagline}</span>
          </div>
        </Link>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          aria-hidden="true"
          onClick={closeDrawer}
        />
      )}

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Sidebar Navigation">
        <div className="sidebar-top">
          <Link to="/" className="brand" onClick={closeDrawer}>
            <div className="brand-icon" aria-hidden="true">
              <GraduationCap size={22} />
            </div>
            <div className="brand-text">
              <span className="brand-title">{CONTACT_INFO.brandName}</span>
              <span className="brand-subtitle">{CONTACT_INFO.tagline}</span>
            </div>
          </Link>

          <nav className="sidebar-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                onClick={closeDrawer}
              >
                <Icon size={17} className="sidebar-link-icon" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-auth-block">
            {isAuthenticated ? (
              <>
                <div className="user-session-pill">
                  <span>{name || 'User'}</span>
                  <span className="role-badge">{role}</span>
                </div>
                <Link to={dashboardPath} className="btn-session-link" onClick={closeDrawer}>
                  <LayoutDashboard size={14} />
                  <span>Go to Dashboard</span>
                </Link>
                <button type="button" className="btn-session-link" onClick={handleLogout}>
                  <LogOut size={14} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="btn-portal-login"
                data-testid="sidebar-login-btn"
                onClick={closeDrawer}
              >
                <LogIn size={15} />
                <span>Login / User Portal</span>
              </Link>
            )}
          </div>

          {copied && (
            <div className="sidebar-toast" role="status">
              <Check size={13} />
              <span>Copied {CONTACT_INFO.phoneDisplay}</span>
            </div>
          )}

          <a
            href={`tel:+91${CONTACT_INFO.phoneRaw}`}
            className="sidebar-phone"
            onClick={handlePhoneClick}
          >
            <Phone size={15} color="#fbbf24" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            className="btn-gold sidebar-cta"
            onClick={() => {
              closeDrawer();
              onBookDemo();
            }}
          >
            Book a Demo
          </button>
        </div>
      </aside>
    </>
  );
}
