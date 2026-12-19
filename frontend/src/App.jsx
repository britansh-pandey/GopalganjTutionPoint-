import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import DemoBookingModal from './components/DemoBookingModal';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import BookingPage from './pages/BookingPage';
import CurriculumPage from './pages/CurriculumPage';
import FounderPage from './pages/FounderPage';
import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import JoinTeacherPage from './pages/JoinTeacherPage';

export default function App() {
  const [modalMode, setModalMode] = useState(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div id="top" className="app-shell">
        <Navbar onBookDemo={() => setDemoModalOpen(true)} />
        <div className="app-content">
          <main className="app-main">
            <Routes>
              <Route
                path="/"
                element={<HomePage onRequestCallback={() => setModalMode('callback')} />}
              />
              <Route path="/founder" element={<FounderPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/curriculum" element={<CurriculumPage />} />
              <Route path="/book-demo" element={<BookingPage />} />
              <Route path="/join-teacher" element={<JoinTeacherPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer onRequestCallback={() => setModalMode('callback')} />
        </div>
        <InquiryModal mode={modalMode} onClose={() => setModalMode(null)} />
        <DemoBookingModal
          isOpen={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
