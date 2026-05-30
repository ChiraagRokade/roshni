import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { courses } from '../data/courses';
import { BookOpen, GraduationCap, Briefcase, Calendar, CheckSquare, ArrowLeft } from 'lucide-react';

const DEFAULT_IMAGES = {
  cmlt: '/img/dmlt.jpg',
  cmrt: '/img/dmrt.jpg',
  cott: '/img/dott.jpg',
  cdt: '/img/dtt.jpg',
  dmlt: '/img/dmlt.jpg',
  dmrt: '/img/dmrt.jpg',
  dott: '/img/dott.jpg',
  ddt: '/img/dtt.jpg',
  pgdmlt: '/img/pgdmlt.jpg',
};

export default function CourseDetail() {
  const { courseId } = useParams();
  
  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="flex-1 bg-slate-50 py-16 px-4 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-brand-navy">Course Not Found</h2>
          <p className="text-slate-600">The requested paramedical program could not be found.</p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 bg-brand-primary text-white py-2.5 px-6 rounded-lg font-bold"
          >
            <ArrowLeft size={16} /> Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const courseImage = DEFAULT_IMAGES[course.id] || '/img/logo75.png';

  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl space-y-8">
        
        {/* Back Link */}
        <div className="text-left">
          <Link 
            to={`/academics/${course.category}`} 
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-accent transition-colors"
          >
            <ArrowLeft size={14} /> Back to {course.category.toUpperCase()} Programs
          </Link>
        </div>

        {/* Title Block */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-premium border border-slate-100 p-6 md:p-8 text-left space-y-4">
          <span className="bg-brand-primary/10 text-brand-primary text-xs font-bold py-1 px-3.5 rounded-full uppercase tracking-wider">
            {course.category} program
          </span>
          <h1 className="text-2xl md:text-3xl font-black text-brand-navy leading-tight">
            {course.title}
          </h1>
          <div className="h-1 w-20 bg-brand-accent rounded"></div>
        </div>

        {/* Hero image and Course specs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl overflow-hidden shadow-md h-64 md:h-full bg-slate-100">
            <img 
              src={courseImage} 
              alt={course.title} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-premium border border-slate-100 flex flex-col justify-between text-left space-y-6">
            <h3 className="text-lg font-bold text-brand-navy border-b pb-2">Program Quick Info</h3>
            
            <div className="space-y-4 flex-1">
              <div className="flex gap-3 items-start text-sm">
                <GraduationCap className="text-brand-accent shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-slate-400 text-xs font-bold">Eligibility</p>
                  <p className="font-extrabold text-brand-navy">{course.qualification}</p>
                </div>
              </div>

              <div className="flex gap-3 items-start text-sm">
                <Calendar className="text-brand-accent shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-slate-400 text-xs font-bold">Duration</p>
                  <p className="font-extrabold text-brand-navy">{course.duration}</p>
                </div>
              </div>

              <div className="flex gap-3 items-start text-sm">
                <CheckSquare className="text-brand-accent shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-slate-400 text-xs font-bold">Gender Restriction</p>
                  <p className="font-extrabold text-brand-navy">{course.gender || "No gender restriction"}</p>
                </div>
              </div>
            </div>

            <a 
              href="https://docs.google.com/forms/d/e/1FAIpQLSclEFyVUxFYkl4dvMkRaaXBdHVnkVZf4sKVry_B0qPvhebyhA/viewform?usp=sf_link" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full text-center bg-brand-primary hover:bg-brand-accent text-white font-extrabold py-3 px-4 rounded-xl shadow transition-colors text-sm tracking-wide uppercase"
            >
              How to Apply
            </a>
          </div>
        </div>

        {/* Details and Subjects */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-premium border border-slate-100 text-left space-y-6">
          <div>
            <h3 className="text-xl font-bold text-brand-primary mb-3">About Course</h3>
            <p className="text-slate-600 text-sm leading-relaxed text-justify">
              {course.about}
            </p>
          </div>

          {course.subjects && course.subjects.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-brand-primary mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-brand-accent" /> Subjects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-600">
                {course.subjects.map((sub, idx) => (
                  <div key={idx} className="flex gap-2 items-start py-1 border-b border-slate-50">
                    <span className="h-5 w-5 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="capitalize">{sub}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {course.selfEmployment && (
            <div>
              <h3 className="text-xl font-bold text-brand-primary mb-2">Self Employment</h3>
              <p className="text-slate-600 text-sm leading-relaxed text-justify">
                {course.selfEmployment}
              </p>
            </div>
          )}

          {course.opportunities && (
            <div>
              <h3 className="text-xl font-bold text-brand-primary mb-3 flex items-center gap-2">
                <Briefcase size={20} className="text-brand-accent" /> Job Opportunities
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed text-justify bg-slate-50 border border-slate-100 p-4 rounded-xl">
                {course.opportunities}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
