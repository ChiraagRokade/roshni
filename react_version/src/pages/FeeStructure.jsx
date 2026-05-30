import React from 'react';
import { IndianRupee, HelpCircle } from 'lucide-react';

const TABLES = [
  {
    title: "Certification Program Fee Structure",
    headers: ["Courses", "Registration Fee", "Tuition Fee (Library + Development) / Year", "Total Fee"],
    rows: [
      ["CMLT", "3,300 ₹", "18,200 ₹", "20,500 ₹"],
      ["CMRT", "3,300 ₹", "18,200 ₹", "20,500 ₹"],
      ["COTT", "3,300 ₹", "18,200 ₹", "20,500 ₹"],
      ["CDT", "3,300 ₹", "18,200 ₹", "20,500 ₹"]
    ],
    bg: "bg-white"
  },
  {
    title: "Diploma Program Fee Structure",
    headers: ["Courses", "Registration Fee", "Tuition Fee (Library + Development) / Year", "Total Fee"],
    rows: [
      ["DMLT", "5,500 ₹", "40,000 ₹", "45,500 ₹"],
      ["DMRT", "5,500 ₹", "40,000 ₹", "45,500 ₹"],
      ["DOTT", "5,500 ₹", "40,000 ₹", "45,500 ₹"],
      ["DDT", "5,500 ₹", "40,000 ₹", "45,500 ₹"]
    ],
    bg: "bg-brand-navy/[0.03]"
  },
  {
    title: "Post Graduate Diploma Program Fee Structure",
    headers: ["Courses", "Registration Fee", "Tuition Fee (Library + Development) / Year", "Total Fee"],
    rows: [
      ["PGDMLT", "8,500 ₹", "66,500 ₹", "75,000 ₹"]
    ],
    bg: "bg-white"
  },
  {
    title: "B.Vocal Program Fee Structure",
    headers: ["Courses", "Registration Fee", "Tuition Fee (Library + Development) / Year", "Total Fee"],
    rows: [
      ["B.MLT", "16,500 ₹", "58,500 ₹", "75,000 ₹"],
      ["B.RMIT", "16,500 ₹", "58,500 ₹", "75,000 ₹"],
      ["B.OTT", "16,500 ₹", "58,500 ₹", "75,000 ₹"],
      ["B.Dialysis Technology", "16,500 ₹", "58,500 ₹", "75,000 ₹"],
      ["B.Physiotherapy", "-", "-", "-"],
      ["B.Patient Care Management", "16,500 ₹", "58,500 ₹", "75,000 ₹"],
      ["B.Hospital Management", "16,500 ₹", "58,500 ₹", "75,000 ₹"],
      ["B.Optometry Technology", "16,500 ₹", "58,500 ₹", "75,000 ₹"]
    ],
    bg: "bg-brand-navy/[0.03]"
  }
];

export default function FeeStructure() {
  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl space-y-12">
        
        {/* Page Title */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-2">
            Fee Structure
          </h1>
          <div className="h-1.5 w-20 bg-brand-primary mx-auto rounded"></div>
        </div>

        {/* Fees Tables */}
        <div className="space-y-12">
          {TABLES.map((table, idx) => (
            <div 
              key={idx}
              className={`${table.bg} rounded-2xl shadow-premium border border-slate-100 p-6 md:p-8 space-y-5`}
            >
              <h3 className="text-xl font-extrabold text-brand-primary text-left border-b-2 border-brand-accent/20 pb-3 flex items-center gap-2">
                <IndianRupee size={22} className="text-brand-accent" /> {table.title}
              </h3>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-brand-navy text-white text-xs font-bold uppercase tracking-wider">
                      {table.headers.map((header, hIdx) => (
                        <th key={hIdx} className="p-4">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm font-semibold text-slate-700 bg-white">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-bold text-brand-navy">{row[0]}</td>
                        <td className="p-4 text-emerald-600 font-bold">{row[1]}</td>
                        <td className="p-4 text-slate-500">{row[2]}</td>
                        <td className="p-4 text-brand-primary font-black">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Support Alert */}
        <div className="bg-slate-100 border-l-4 border-slate-400 rounded-r-2xl p-4 flex gap-3 text-left">
          <HelpCircle className="text-slate-500 shrink-0 mt-0.5" size={20} />
          <p className="text-xs text-slate-600 leading-relaxed font-semibold">
            For specific installment queries, concessions, and scholarship procedures, please contact our administrative desk directly using the details provided on the Contact Page.
          </p>
        </div>

      </div>
    </div>
  );
}
