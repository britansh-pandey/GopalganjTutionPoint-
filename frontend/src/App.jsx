import { LayoutDashboard, LogIn, LogOut } from 'lucide-react';
import { useState } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';
import './styles/portal.css';
import DemoBookingModal from './components/DemoBookingModal';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import { AuthProvider, useAuth } from './context/AuthContext';
import AdminLayout from './layouts/AdminLayout';
import ParentLayout from './layouts/ParentLayout';
import TeacherLayout from './layouts/TeacherLayout';
import BookingPage from './pages/BookingPage';
import CurriculumPage from './pages/CurriculumPage';
import FounderPage from './pages/FounderPage';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import JoinTeacherPage from './pages/JoinTeacherPage';
import Login from './pages/Login';

function PublicTopBar() {
  const { isAuthenticated, name, role, dashboardPath, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="public-topbar">
      {isAuthenticated ? (
        <>
          <div className="user-session-pill">
            <span>{name || 'User'}</span>
            <span className="role-badge">{role}</span>
          </div>
          <Link to={dashboardPath} className="btn-session-link">
            <LayoutDashboard size={14} />
            <span>Go to Dashboard</span>
          </Link>
          <button type="button" className="btn-session-link" onClick={handleLogout}>
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </>
      ) : (
        <Link to="/login" className="btn-portal-login" data-testid="header-login-btn">
          <LogIn size={15} />
          <span>Login / User Portal</span>
        </Link>
      )}
    </div>
  );
}

function PublicLayout({ onRequestCallback, onBookDemo }) {
  return (
    <div id="top" className="app-shell">
      <Navbar onBookDemo={onBookDemo} />
      <div className="app-content">
        <PublicTopBar />
        <main className="app-main">
          <Routes>
            <Route
              path="/"
              element={<HomePage onRequestCallback={onRequestCallback} />}
            />
            <Route path="/founder" element={<FounderPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/curriculum" element={<CurriculumPage />} />
            <Route path="/book-demo" element={<BookingPage />} />
            <Route path="/join-teacher" element={<JoinTeacherPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer onRequestCallback={onRequestCallback} />
      </div>
    </div>
  );
}

export default function App() {
  const [modalMode, setModalMode] = useState(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/parent/*"
            element={
              <ProtectedRoute allowedRoles={['PARENT']}>
                <ParentLayout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher/*"
            element={
              <ProtectedRoute allowedRoles={['TEACHER']}>
                <TeacherLayout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/*"
            element={
              <PublicLayout
                onRequestCallback={() => setModalMode('callback')}
                onBookDemo={() => setDemoModalOpen(true)}
              />
            }
          />
        </Routes>
        <InquiryModal mode={modalMode} onClose={() => setModalMode(null)} />
        <DemoBookingModal
          isOpen={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
