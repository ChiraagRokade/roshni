import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { courses } from '../data/courses';
import { GraduationCap, Award, BookOpen, Clock } from 'lucide-react';

const CATEGORY_META = {
  certification: {
    title: "Certification Programs",
    desc: "Short-term technical programs designed to equip you with specific clinical laboratory and healthcare skill sets.",
    icon: <Award className="w-8 h-8 text-brand-primary" />
  },
  diploma: {
    title: "Diploma Programs",
    desc: "One-year foundational diploma courses in critical paramedical fields for intermediate graduates.",
    icon: <BookOpen className="w-8 h-8 text-brand-primary" />
  },
  pgdiploma: {
    title: "Post Graduate Diploma Programs",
    desc: "Advanced postgraduate clinical training courses designed for science and laboratory graduates.",
    icon: <GraduationCap className="w-8 h-8 text-brand-primary" />
  },
  bvocal: {
    title: "B.Vocal Degree Programs",
    desc: "Three-year intensive vocational degree programs focusing on hands-on practical skills and clinical partnerships.",
    icon: <GraduationCap className="w-8 h-8 text-brand-primary" />
  }
};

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

export default function CoursesList() {
  const { category } = useParams();
  const meta = CATEGORY_META[category] || { title: "Academics", desc: "Browse our courses", icon: <BookOpen /> };
  
  const filteredCourses = courses.filter(course => course.category === category);

  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl space-y-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-block bg-brand-primary/10 p-3 rounded-full mb-2">
            {meta.icon}
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-navy">
            {meta.title}
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            {meta.desc}
          </p>
          <div className="h-1.5 w-16 bg-brand-primary mx-auto rounded"></div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCourses.map((course) => {
              const image = DEFAULT_IMAGES[course.id] || '/img/logo75.png';
              return (
                <div 
                  key={course.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-premium shadow-premium-hover transition-all flex flex-col"
                >
                  <div className="h-56 w-full overflow-hidden bg-slate-100 relative">
                    <img 
                      src={image} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-brand-navy/90 text-brand-accent text-xs font-bold py-1 px-3 rounded-full flex items-center gap-1">
                      <Clock size={12} /> {course.duration}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col text-left space-y-3">
                    <h3 className="text-lg md:text-xl font-bold text-brand-navy line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-slate-500 text-xs font-semibold">
                      Eligibility: <span className="text-brand-accent font-bold">{course.qualification}</span>
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 text-justify">
                      {course.about}
                    </p>
                    
                    <div className="pt-4 mt-auto">
                      <Link 
                        to={`/courses/${course.id}`}
                        className="inline-block bg-brand-primary hover:bg-brand-accent text-white font-bold py-2.5 px-6 rounded-full text-xs transition-colors transition-premium shadow-md"
                      >
                        Read Full Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl shadow border border-slate-100 text-slate-500 font-semibold">
            No courses found in this category.
          </div>
        )}

      </div>
    </div>
  );
}
