import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Popup from './components/Popup';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import VisionMission from './pages/VisionMission';
import CoursesList from './pages/CoursesList';
import CourseDetail from './pages/CourseDetail';
import AdmissionDoc from './pages/AdmissionDoc';
import FeeStructure from './pages/FeeStructure';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// Scroll to Top on Page Navigation (Premium UX)
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AppContent() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Scroll Behavior */}
      <ScrollToTop />

      {/* Header / Navbar */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/academics/:category" element={<CoursesList />} />
          <Route path="/courses/:courseId" element={<CourseDetail />} />
          <Route path="/admission-requirements" element={<AdmissionDoc />} />
          <Route path="/fee-structure" element={<FeeStructure />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          {/* Fallback to Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Marketing Delayed Popup */}
      <Popup />

      {/* Footer */}
      <Footer />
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
