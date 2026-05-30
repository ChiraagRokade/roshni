import React from 'react';
import { Target, Compass } from 'lucide-react';

export default function VisionMission() {
  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl space-y-10">
        
        {/* Page Title */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-2">
            Our Vision & Mission
          </h1>
          <div className="h-1.5 w-24 bg-brand-primary mx-auto rounded"></div>
        </div>

        {/* Vision Card */}
        <div className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-brand-primary/10 p-3 rounded-lg text-brand-primary">
              <Compass size={28} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-brand-primary">Our Vision</h2>
          </div>
          <div className="h-0.5 w-12 bg-brand-accent"></div>
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed text-justify">
            <p>
              “To be internationally recognized as a premier institution of excellence providing quality education, research, and consultancy services to the global society. Our vision is to build professionally superior and ethical professionals, and to empower the world with a commendable workforce adept at meeting the challenges of the 21st century.”
            </p>
            <p>
              “Our endeavor is to impart knowledge and develop critical skills necessary to succeed both in professional and personal life by promoting learning supported by world-class faculty, infrastructure, technology, curricula and collaborative teaching and research with premier institutions in India and abroad. Our mission is to empower each section of society through education and produce socially committed professionals.”
            </p>
          </div>
        </div>

        {/* Mission Card */}
        <div className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 md:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-brand-primary/10 p-3 rounded-lg text-brand-primary">
              <Target size={28} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-brand-primary">Our Mission</h2>
          </div>
          <div className="h-0.5 w-12 bg-brand-accent"></div>
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed text-justify">
            <p>
              "We endeavor to impart knowledge and develop critical skills necessary to succeed both in professional and personal life by promoting learning supported by world-class faculty, infrastructure, technology, curricula, and collaborative teaching and research with premier institutions in India and abroad. Our mission is to empower each section of society through education and produce socially committed professionals."
            </p>
            <p>
              "To be internationally recognized as a premier institution of excellence providing quality education, research, and consultancy services to the global society. Our vision is to build professionally superior and ethical professionals, and to empower the world with a commendable workforce adept at meeting the challenges of the 21st century."
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
