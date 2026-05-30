import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function Popup() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show only once per session
    const hasSeenPopup = sessionStorage.getItem('hasSeenPopup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setShowPopup(false);
    sessionStorage.setItem('hasSeenPopup', 'true');
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 modal-overlay-fade"
        onClick={handleClose}
      ></div>

      {/* Popup Content */}
      <div className="relative bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 text-center z-10 border-t-8 border-brand-primary transform transition-all transition-premium">
        
        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-3 right-3 text-slate-400 hover:text-brand-primary transition-colors p-1 rounded-full hover:bg-slate-100"
          aria-label="Close popup"
        >
          <X size={20} />
        </button>

        {/* Logo */}
        <img 
          src="/img/logo25.png" 
          alt="Roshni Paramedical Institute Logo" 
          className="w-24 mx-auto mb-4 object-contain"
        />

        {/* Text Details */}
        <h3 className="text-xl font-extrabold text-brand-primary mb-2">
          Admission Open for All Courses
        </h3>
        <p className="text-sm text-slate-600 mb-6">
          Enroll today in our professional Certification, Diploma, and B.Vocal courses to secure your future in healthcare!
        </p>

        {/* Actions */}
        <div className="space-y-3">
          <a 
            href="https://docs.google.com/forms/d/e/1FAIpQLSclEFyVUxFYkl4dvMkRaaXBdHVnkVZf4sKVry_B0qPvhebyhA/viewform?usp=sf_link" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={handleClose}
            className="block w-full bg-brand-primary hover:bg-brand-accent text-white font-extrabold py-3 px-6 rounded-lg shadow-md transition-colors transition-premium"
          >
            APPLY NOW
          </a>
          <div className="text-xs text-brand-navy font-bold space-y-1">
            <p>Contact Us: +91 9209099971</p>
            <p>Contact Us: +91 8686897474</p>
          </div>
        </div>
      </div>
    </div>
  );
}
