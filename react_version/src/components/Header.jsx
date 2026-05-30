import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Award, Menu, X, ChevronDown } from 'lucide-react';
import EnquiryModal from './EnquiryModal';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <>
      {/* Top Banner (Desktop only) */}
      <div className="bg-brand-navy text-white text-xs py-2 px-4 hidden md:block border-b border-brand-primary/20">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 font-semibold text-brand-accent animate-pulse">
              <span className="h-2 w-2 rounded-full bg-brand-accent inline-block"></span>
              Admission Open 2026-27
            </span>
            <span className="text-slate-400">|</span>
            <a 
              href="mailto:admission@roshniparamedical.com" 
              className="flex items-center gap-1.5 hover:text-brand-accent transition-colors"
            >
              <Mail size={13} className="text-brand-accent" />
              admission@roshniparamedical.com
            </a>
          </div>
          
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsEnquiryOpen(true)}
              className="bg-brand-primary hover:bg-brand-accent text-white font-bold px-3 py-1 rounded transition-colors text-xs shadow cursor-pointer"
            >
              Admission Enquiry
            </button>
            <a 
              href="tel:+919209099971" 
              className="flex items-center gap-1 hover:text-brand-accent transition-colors font-semibold"
            >
              <Phone size={13} className="text-brand-accent" />
              +91 9209099971 / 8686897474
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/img/logo25.png" 
              alt="Roshni Paramedical Logo" 
              className="h-16 w-auto object-contain hover:scale-105 transition-transform" 
            />
            <div className="hidden lg:block">
              <span className="block text-sm font-black text-brand-navy tracking-wide uppercase">
                Roshni Paramedical
              </span>
              <span className="block text-[10px] text-brand-primary font-bold tracking-widest uppercase">
                Institute
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link 
              to="/" 
              className={`text-brand-navy font-bold hover:text-brand-primary transition-colors text-sm uppercase tracking-wider nav-link-underline ${
                location.pathname === '/' ? 'text-brand-primary border-b-2 border-brand-primary pb-1' : ''
              }`}
            >
              Home
            </Link>

            {/* About Dropdown */}
            <div className="relative group">
              <button 
                className="flex items-center gap-1 text-brand-navy font-bold hover:text-brand-primary transition-colors text-sm uppercase tracking-wider cursor-pointer"
                onClick={() => toggleDropdown('about')}
              >
                About <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-100 rounded-lg shadow-xl py-2 hidden group-hover:block transition-all transform origin-top-left">
                <Link to="/about" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  About Us
                </Link>
                <Link to="/vision-mission" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  Vision & Mission
                </Link>
              </div>
            </div>

            {/* Academics Dropdown */}
            <div className="relative group">
              <button 
                className="flex items-center gap-1 text-brand-navy font-bold hover:text-brand-primary transition-colors text-sm uppercase tracking-wider cursor-pointer"
                onClick={() => toggleDropdown('academics')}
              >
                Academics <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-100 rounded-lg shadow-xl py-2 hidden group-hover:block transition-all transform origin-top-left">
                <Link to="/academics/certification" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  Certification Programs
                </Link>
                <Link to="/academics/diploma" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  Diploma Programs
                </Link>
                <Link to="/academics/pgdiploma" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  Post Graduate Diplomas
                </Link>
                <Link to="/academics/bvocal" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  B.Vocal Degrees
                </Link>
              </div>
            </div>

            {/* Admission Dropdown */}
            <div className="relative group">
              <button 
                className="flex items-center gap-1 text-brand-navy font-bold hover:text-brand-primary transition-colors text-sm uppercase tracking-wider cursor-pointer"
                onClick={() => toggleDropdown('admission')}
              >
                Admission <ChevronDown size={14} />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-100 rounded-lg shadow-xl py-2 hidden group-hover:block transition-all transform origin-top-left">
                <Link to="/admission-requirements" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  Required Documents
                </Link>
                <Link to="/fee-structure" className="block px-4 py-2 text-sm text-brand-navy font-semibold hover:bg-slate-50 hover:text-brand-primary">
                  Fee Structure
                </Link>
              </div>
            </div>

            <Link 
              to="/gallery" 
              className={`text-brand-navy font-bold hover:text-brand-primary transition-colors text-sm uppercase tracking-wider nav-link-underline ${
                location.pathname === '/gallery' ? 'text-brand-primary border-b-2 border-brand-primary pb-1' : ''
              }`}
            >
              Gallery
            </Link>

            <Link 
              to="/contact" 
              className={`text-brand-navy font-bold hover:text-brand-primary transition-colors text-sm uppercase tracking-wider nav-link-underline ${
                location.pathname === '/contact' ? 'text-brand-primary border-b-2 border-brand-primary pb-1' : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Navigation Controls */}
          <div className="flex items-center gap-4 lg:hidden">
            <button 
              onClick={() => setIsEnquiryOpen(true)}
              className="bg-brand-primary text-white font-bold px-3 py-1.5 rounded text-xs"
            >
              Enquire
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-navy focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 shadow-inner px-4 py-3 space-y-3 absolute top-full left-0 w-full z-30 max-h-[85vh] overflow-y-auto">
            <Link to="/" className="block text-brand-navy font-bold text-sm uppercase py-2 border-b border-slate-50">
              Home
            </Link>

            {/* About Submenu */}
            <div>
              <button 
                onClick={() => toggleDropdown('mobile-about')}
                className="w-full flex justify-between items-center text-brand-navy font-bold text-sm uppercase py-2 border-b border-slate-50"
              >
                <span>About</span>
                <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === 'mobile-about' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'mobile-about' && (
                <div className="pl-4 bg-slate-50 py-1 space-y-1">
                  <Link to="/about" className="block text-brand-navy font-semibold text-xs py-2">
                    About Us
                  </Link>
                  <Link to="/vision-mission" className="block text-brand-navy font-semibold text-xs py-2">
                    Vision & Mission
                  </Link>
                </div>
              )}
            </div>

            {/* Academics Submenu */}
            <div>
              <button 
                onClick={() => toggleDropdown('mobile-academics')}
                className="w-full flex justify-between items-center text-brand-navy font-bold text-sm uppercase py-2 border-b border-slate-50"
              >
                <span>Academics</span>
                <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === 'mobile-academics' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'mobile-academics' && (
                <div className="pl-4 bg-slate-50 py-1 space-y-1">
                  <Link to="/academics/certification" className="block text-brand-navy font-semibold text-xs py-2">
                    Certification Programs
                  </Link>
                  <Link to="/academics/diploma" className="block text-brand-navy font-semibold text-xs py-2">
                    Diploma Programs
                  </Link>
                  <Link to="/academics/pgdiploma" className="block text-brand-navy font-semibold text-xs py-2">
                    Post Graduate Diplomas
                  </Link>
                  <Link to="/academics/bvocal" className="block text-brand-navy font-semibold text-xs py-2">
                    B.Vocal Degrees
                  </Link>
                </div>
              )}
            </div>

            {/* Admission Submenu */}
            <div>
              <button 
                onClick={() => toggleDropdown('mobile-admission')}
                className="w-full flex justify-between items-center text-brand-navy font-bold text-sm uppercase py-2 border-b border-slate-50"
              >
                <span>Admission</span>
                <ChevronDown size={16} className={`transform transition-transform ${activeDropdown === 'mobile-admission' ? 'rotate-180' : ''}`} />
              </button>
              {activeDropdown === 'mobile-admission' && (
                <div className="pl-4 bg-slate-50 py-1 space-y-1">
                  <Link to="/admission-requirements" className="block text-brand-navy font-semibold text-xs py-2">
                    Required Documents
                  </Link>
                  <Link to="/fee-structure" className="block text-brand-navy font-semibold text-xs py-2">
                    Fee Structure
                  </Link>
                </div>
              )}
            </div>

            <Link to="/gallery" className="block text-brand-navy font-bold text-sm uppercase py-2 border-b border-slate-50">
              Gallery
            </Link>

            <Link to="/contact" className="block text-brand-navy font-bold text-sm uppercase py-2 border-b border-slate-50">
              Contact
            </Link>
            
            {/* Quick Contact for Mobile */}
            <div className="bg-slate-100 p-3 rounded-lg text-xs space-y-1 text-center font-bold text-brand-navy">
              <p>Email: admission@roshniparamedical.com</p>
              <p>Tel: +91 9209099971 / 8686897474</p>
            </div>
          </div>
        )}
      </header>

      {/* Enrollment Modal */}
      <EnquiryModal 
        isOpen={isEnquiryOpen} 
        onClose={() => setIsEnquiryOpen(false)} 
      />
    </>
  );
}
