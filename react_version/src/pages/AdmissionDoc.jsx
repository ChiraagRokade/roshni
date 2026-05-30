import React from 'react';
import { ArrowDown, CheckSquare, AlertTriangle } from 'lucide-react';

const DOC_SECTIONS = [
  {
    id: "certi",
    title: "Document List for Certification Courses",
    docs: [
      "3 Passport size photos",
      "10th Marksheet",
      "12th Marksheet",
      "Leaving Certificate",
      "All these documents original and 2 xerox sets"
    ]
  },
  {
    id: "dipl",
    title: "Document List for Diploma Courses",
    docs: [
      "3 Passport size photos",
      "10th Marksheet",
      "12th Marksheet",
      "Leaving Certificate",
      "All these documents original and 2 xerox sets"
    ]
  },
  {
    id: "pgdipl",
    title: "Document List for Post Graduate Diploma Courses",
    docs: [
      "3 Passport size photos",
      "10th Marksheet",
      "12th Marksheet",
      "Diploma Marksheet",
      "Leaving Certificate",
      "All these documents original and 2 xerox sets"
    ]
  },
  {
    id: "bvoc",
    title: "Document List for B.Vocal Courses",
    docs: [
      "3 Passport size photos",
      "10th Marksheet",
      "12th Marksheet",
      "Leaving Certificate",
      "All these documents original and 2 xerox sets"
    ]
  }
];

export default function AdmissionDoc() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl space-y-10">
        
        {/* Title */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-2">
            Admission Requirement Documents
          </h1>
          <div className="h-1.5 w-32 bg-brand-primary mx-auto rounded"></div>
        </div>

        {/* Index Navigation */}
        <div className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 md:p-8 text-left space-y-4">
          <h3 className="text-lg font-bold text-brand-navy border-b pb-2">
            Select Your Program Category
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {DOC_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className="flex items-center justify-between bg-slate-50 hover:bg-brand-primary/10 border border-slate-150 rounded-xl p-3 text-xs font-bold text-brand-navy hover:text-brand-primary transition-all text-left cursor-pointer"
              >
                <span>{sec.title.replace("Document List for ", "")}</span>
                <ArrowDown size={14} className="shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Note */}
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl p-4 flex gap-3 text-left">
          <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
          <div className="text-xs text-amber-900 leading-relaxed font-semibold">
            <span className="font-extrabold uppercase">Original Document Returns Note:</span>
            <p className="mt-1">
              Original marksheets will be returned to you within 15 days after validation. However, leaving certificates will be returned after 60 days from the date of admission.
            </p>
          </div>
        </div>

        {/* Checklists */}
        <div className="space-y-8">
          {DOC_SECTIONS.map((sec) => (
            <div 
              key={sec.id}
              id={sec.id}
              className="bg-white rounded-2xl shadow-premium border border-slate-100 p-6 md:p-8 text-left scroll-mt-24"
            >
              <h3 className="text-lg font-extrabold text-brand-primary border-b-2 border-brand-accent pb-3 mb-6">
                {sec.title}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sec.docs.map((doc, idx) => (
                  <div 
                    key={idx}
                    className="flex gap-3 items-center bg-slate-50 border border-slate-100 p-3.5 rounded-xl text-slate-700 text-sm font-semibold hover:border-brand-primary/30 transition-all"
                  >
                    <CheckSquare size={18} className="text-brand-accent shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
