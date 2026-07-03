import React, { useEffect, useState } from 'react'
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'

// ScrollToTop on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <ScrollToTop />
      <Navbar />
      
      <main className="flex-grow pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />

      {/* Back to Top FAB */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-10 right-10 z-50 bg-secondary text-white w-14 h-14 rounded-full shadow-2xl items-center justify-center hover:scale-110 active:scale-95 transition-all ${
          showBackToTop ? 'flex' : 'hidden'
        }`}
        id="backToTop"
        aria-label="Back to top"
      >
        <span className="material-symbols-outlined">arrow_upward</span>
      </button>

      {/* Sticky Contact Float (Mobile/Tablet Friendly) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-4 sticky-contact-float md:hidden">
        <a className="bg-primary text-white p-4 rounded-full shadow-2xl flex items-center justify-center" href="tel:+9198XXXXXXXX" aria-label="Call R.K. Yadav">
          <span className="material-symbols-outlined">call</span>
        </a>
        <a className="bg-green-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center" href="https://wa.me/9198XXXXXXXX" aria-label="WhatsApp R.K. Yadav">
          <span className="material-symbols-outlined">chat</span>
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
