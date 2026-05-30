import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-12 pb-6 border-t-4 border-brand-primary">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* About Section */}
        <div className="space-y-4">
          <h5 className="text-lg font-bold border-b-2 border-brand-accent pb-2 inline-block">
            Roshni Paramedical Institute
          </h5>
          <p className="text-sm text-slate-300 leading-relaxed text-justify">
            Vishwadeep education society’s Roshni paramedical institute since 2020-21 has established itself as premier center for paramedical courses. We run various Certificates, Diploma, B.Vocal & M. Vocal Courses.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed text-justify">
            The institute continuously consolidating the system and adding innovative curriculum and increasing effectiveness. We believe in a formal education along with an excellent intellectual qualification to develop skilled students.
          </p>
        </div>

        {/* Council Links */}
        <div className="space-y-4">
          <h5 className="text-lg font-bold border-b-2 border-brand-accent pb-2 inline-block">
            Useful Links
          </h5>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a 
                href="https://cpsigovt.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-brand-accent transition-colors"
              >
                Council of Paramedical Science of India
              </a>
            </li>
          </ul>
        </div>

        {/* Academics Links */}
        <div className="space-y-4">
          <h5 className="text-lg font-bold border-b-2 border-brand-accent pb-2 inline-block">
            Courses Offered
          </h5>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/academics/certification" className="text-slate-300 hover:text-brand-accent transition-colors">
                Certification Courses
              </Link>
            </li>
            <li>
              <Link to="/academics/diploma" className="text-slate-300 hover:text-brand-accent transition-colors">
                Diploma Courses
              </Link>
            </li>
            <li>
              <Link to="/academics/pgdiploma" className="text-slate-300 hover:text-brand-accent transition-colors">
                Post Graduate Diplomas
              </Link>
            </li>
            <li>
              <Link to="/academics/bvocal" className="text-slate-300 hover:text-brand-accent transition-colors">
                B.Vocal Programs
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h5 className="text-lg font-bold border-b-2 border-brand-accent pb-2 inline-block">
            Address & Contact
          </h5>
          <ul className="space-y-3.5 text-sm text-slate-300">
            <li className="flex gap-2 items-start">
              <MapPin size={18} className="text-brand-accent shrink-0 mt-0.5" />
              <span>106A, 2nd Floor, Maharashtra Electronics Corporation, below Samsung Mobile Service Centre, Hadapsar, Solapur - Pune Hwy, Pune, Maharashtra 411028</span>
            </li>
            <li className="flex gap-2 items-center">
              <Phone size={16} className="text-brand-accent shrink-0" />
              <a href="tel:+918686897474" className="hover:text-brand-accent transition-colors">
                +91 8686897474 / 8669068242
              </a>
            </li>
            <li className="flex gap-2 items-center">
              <Mail size={16} className="text-brand-accent shrink-0" />
              <a href="mailto:roshniparame@gmail.com" className="hover:text-brand-accent transition-colors">
                roshniparame@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <hr className="my-8 border-slate-700" />

      {/* Social and copyright */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Social Icons */}
        <div className="flex gap-4">
          <a 
            href="#" 
            className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-700 hover:bg-brand-primary text-white transition-colors"
            aria-label="Twitter/X"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a 
            href="https://www.instagram.com/_roshni_paramedical_/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-700 hover:bg-brand-primary text-white transition-colors"
            aria-label="Instagram"
          >
            <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a 
            href="https://www.youtube.com/channel/UCEDZen1cUOMlVHFGCLXg3gQ/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-700 hover:bg-brand-primary text-white transition-colors"
            aria-label="YouTube"
          >
            <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
            </svg>
          </a>
          <a 
            href="https://www.facebook.com/roshniparamedicalinstitute/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-700 hover:bg-brand-primary text-white transition-colors"
            aria-label="Facebook"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
            </svg>
          </a>
        </div>

        {/* Copy text */}
        <div className="text-center md:text-right text-xs text-slate-400 font-semibold">
          <p>Copyright © 2021-2026 All Rights Reserved Roshni Paramedical Institute</p>
          <p className="mt-1">
            Designed By{' '}
            <a 
              href="https://linktr.ee/ChiraagRokade/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brand-accent hover:underline font-bold"
            >
              Chiraag Rokade
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
