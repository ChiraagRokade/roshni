import React from 'react';

export default function About() {
  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl space-y-12">
        {/* Page Title */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-2">
            About Us
          </h1>
          <div className="h-1.5 w-16 bg-brand-primary mx-auto rounded"></div>
        </div>

        {/* Director Message */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-premium border border-slate-100 p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="w-48 shrink-0 flex items-center justify-center bg-slate-100 rounded-xl overflow-hidden p-2">
            <img 
              src="/img/dir.png" 
              alt="Director" 
              className="max-h-56 object-cover rounded-lg"
            />
          </div>
          <div className="text-left space-y-4 flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-brand-primary">
              Director Message
            </h3>
            <div className="h-0.5 w-16 bg-brand-accent rounded"></div>
            <p className="text-slate-600 leading-relaxed text-justify text-sm">
              I warmly welcome you all to Roshni Paramedical Institute, whose mission is to turn students like you into paramedical professionals by imparting expert academic knowledge blended with practical training provided in the environment of the best infrastructure and facilities.
            </p>
            <p className="text-slate-600 leading-relaxed text-justify text-sm">
              Our students trained on the latest and highly sophisticated technology, by eminent doctors and efficient technicians. Our students are in great demand in the health care industry, as there is an acute shortage of skilled manpower in this segment.
            </p>
            <p className="text-slate-600 leading-relaxed text-justify text-sm">
              We look upon our students to become responsible citizens and thus serve the healthcare industry with dedication and sincerity and help in saving lives.
            </p>
          </div>
        </div>

        {/* Principal Message */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-premium border border-slate-100 p-6 md:p-10 flex flex-col md:flex-row-reverse gap-8 items-center">
          <div className="w-48 shrink-0 flex items-center justify-center bg-slate-100 rounded-xl overflow-hidden p-2">
            <img 
              src="/img/prin.png" 
              alt="Principal" 
              className="max-h-56 object-cover rounded-lg"
            />
          </div>
          <div className="text-left space-y-4 flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-brand-primary">
              Principal’s Message
            </h3>
            <div className="h-0.5 w-16 bg-brand-accent rounded"></div>
            <p className="text-slate-700 font-semibold text-sm">
              Dear Students,
            </p>
            <p className="text-slate-600 leading-relaxed text-justify text-sm">
              Welcome, all of you, to Roshni Paramedical Institute. We thrilled to be partnering with you as you participate in an exciting educational journey.
            </p>
            <p className="text-slate-600 leading-relaxed text-justify text-sm">
              The world is changing and so are we. We are constantly evolving our teaching methods, adding value to the syllabus, keeping abreast with the latest trends in the industry. All this, to help our students keep ahead of the rest.
            </p>
            <p className="text-slate-600 leading-relaxed text-justify text-sm">
              I am confident that the year ahead will be full of rewarding experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
