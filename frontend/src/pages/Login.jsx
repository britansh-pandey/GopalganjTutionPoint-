import { AlertCircle, ArrowLeft, GraduationCap, Lock, LogIn, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getDashboardPath, useAuth } from '../context/AuthContext';
import { CONTACT_INFO } from '../data/content';
import { loginUser } from '../services/api';

const ROLE_OPTIONS = [
  { id: 'ADMIN', label: 'Admin', email: 'admin@gurukuldirect.in' },
  { id: 'PARENT', label: 'Parent', email: 'parent@gurukuldirect.in' },
  { id: 'TEACHER', label: 'Teacher', email: 'teacher@gurukuldirect.in' },
];

export default function Login() {
  const [selectedRole, setSelectedRole] = useState('ADMIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (option) => {
    setSelectedRole(option.id);
    setEmail(option.email);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await loginUser({ email: email.trim(), password });
      const payload = response.data || response;
      const session = login({
        token: payload.token,
        role: payload.role,
        name: payload.name,
        email: payload.email || email.trim(),
      });
      navigate(getDashboardPath(session.role), { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand-row">
          <Link to="/" className="brand" style={{ padding: 0 }}>
            <div className="brand-icon" aria-hidden="true">
              <GraduationCap size={20} />
            </div>
            <div className="brand-text">
              <span className="brand-title" style={{ color: 'var(--obsidian-900)' }}>
                {CONTACT_INFO.brandName}
              </span>
              <span className="brand-subtitle" style={{ color: 'var(--gold-600)' }}>
                {CONTACT_INFO.tagline}
              </span>
            </div>
          </Link>

          <Link to="/" className="login-back-link">
            <ArrowLeft size={14} />
            <span>Home</span>
          </Link>
        </div>

        <h1 className="login-heading">
          Portal <span className="serif-accent" style={{ color: 'var(--gold-600)' }}>Sign In</span>
        </h1>
        <p className="login-subtitle">
          Access your personalized Admin, Parent, or Teacher dashboard.
        </p>

        {error && (
          <div className="login-error" role="alert">
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="loginRole" className="form-label">
              Select Role
            </label>
            <select
              id="loginRole"
              className="form-control"
              value={selectedRole}
              onChange={(e) => {
                const chosen = ROLE_OPTIONS.find((opt) => opt.id === e.target.value);
                if (chosen) handleRoleSelect(chosen);
              }}
            >
              {ROLE_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="loginEmail" className="form-label">
              Email Address
            </label>
            <div className="login-input-wrap">
              <Mail size={16} className="login-input-icon" />
              <input
                id="loginEmail"
                type="email"
                className="form-control login-input"
                placeholder="you@gurukuldirect.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="loginPassword" className="form-label">
              Password
            </label>
            <div className="login-input-wrap">
              <Lock size={16} className="login-input-icon" />
              <input
                id="loginPassword"
                type="password"
                className="form-control login-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
          </div>

          <button type="submit" className="btn-gold btn-submit-full" disabled={loading}>
            <LogIn size={16} />
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
