import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, BookOpen, Users, Award, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  '/img/slider/33.png',
  '/img/slider/44.png',
  '/img/slider/6.jpg',
  '/img/slider/7.jpg',
  '/img/slider/8.jpg'
];

const ADVANTAGES = [
  {
    icon: <BookOpen className="text-brand-accent" size={40} />,
    title: "Take the classroom with you",
    desc: "At Roshni Paramedical Institute, we provide you with the new-age learning experience at our centers through future-ready classrooms and fully automated content delivery on the Career app. We make learning sessions fun and classrooms more engaging for our students."
  },
  {
    icon: <Shield className="text-brand-accent" size={40} />,
    title: "Get practical work experience",
    desc: "A student gets the best of both worlds at Roshni Paramedical Institute. Along with the theoretical knowledge, we also provide 5-6 months of practical training with renowned hospitals to make the student job-ready with the skill-set to handle real-life professional situations."
  },
  {
    icon: <Users className="text-brand-accent" size={40} />,
    title: "Train with industry experts",
    desc: "We provide the students with an opportunity to learn from industry leaders and medical experts. Students receive mentorship through guests lectures, hospital visits and Disha Saathi sessions. It also helps them to fast-track their professional career."
  },
  {
    icon: <Award className="text-brand-accent" size={40} />,
    title: "Learn to earn",
    desc: "At Roshni Paramedical Institute, we train our students in the employable skills that give a head start to their professional career. We provide exposure to our students to the latest technology and machinery through our exclusive partnerships with global organizations."
  }
];

const POPULAR_COURSES = [
  { id: 'cmlt', title: 'Certificate in Medical Laboratory Technology (CMLT)', img: '/img/dmlt.jpg', category: 'certification' },
  { id: 'cmrt', title: 'Certificate in Medical Radiology (CMRT)', img: '/img/dmrt.jpg', category: 'certification' },
  { id: 'dmlt', title: 'Diploma in Medical Laboratory Technology (DMLT)', img: '/img/dmlt.jpg', category: 'diploma' },
  { id: 'dmrt', title: 'Diploma in Radiology Therapy (DMRT)', img: '/img/dmrt.jpg', category: 'diploma' },
  { id: 'dott', title: 'Diploma in Operation Theatre Technology (DOTT)', img: '/img/dott.jpg', category: 'diploma' },
  { id: 'pgdmlt', title: 'Post Graduate Diploma in Medical Laboratory Technology (PGDMLT)', img: '/img/pgdmlt.jpg', category: 'pgdiploma' }
];

const PLACED_STUDENTS = [
  { name: 'Apeksha', img: '/img/placement/apeksha.png' },
  { name: 'Nidha', img: '/img/placement/nidha.png' },
  { name: 'Krishnat', img: '/img/placement/krishnat.png' },
  { name: 'Mahesh', img: '/img/placement/mahesh.png' }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((currentSlide + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((currentSlide - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <div className="flex-1">
      {/* Autoplay Hero Slider */}
      <section className="relative overflow-hidden h-[30vh] sm:h-[45vh] md:h-[60vh] lg:h-[70vh] bg-slate-900">
        <div className="absolute inset-0 flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {SLIDES.map((slide, idx) => (
            <div key={idx} className="min-w-full h-full relative">
              <img 
                src={slide} 
                alt={`Slider ${idx + 1}`} 
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 md:p-12">
                <div className="text-white max-w-xl text-left">
                  <h1 className="text-2xl md:text-4xl font-extrabold uppercase mb-2 tracking-wide leading-tight text-white">
                    Roshni Paramedical Institute
                  </h1>
                  <p className="text-xs md:text-sm text-slate-200 hidden sm:block">
                    Pioneering healthcare education since 2020-21. Empowering students with industry-expert training.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-brand-primary text-white p-2 rounded-full transition-colors z-10 cursor-pointer"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-brand-primary text-white p-2 rounded-full transition-colors z-10 cursor-pointer"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {SLIDES.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 w-2.5 rounded-full transition-all ${
                currentSlide === idx ? 'bg-brand-primary scale-125' : 'bg-white/60'
              }`}
            ></button>
          ))}
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-12 px-4 bg-slate-50">
        <div className="container mx-auto">
          <div className="bg-white rounded-2xl p-6 md:p-10 shadow-premium flex flex-col md:flex-row gap-8 items-center border border-slate-100">
            <div className="w-48 shrink-0 flex items-center justify-center">
              <img 
                src="/img/logo.png" 
                alt="RPI Logo" 
                className="max-h-48 object-contain"
              />
            </div>
            <div className="text-left space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-primary">
                Welcome to Roshni Paramedical Institute
              </h2>
              <div className="h-1 w-20 bg-brand-primary rounded"></div>
              <p className="text-slate-600 leading-relaxed text-justify">
                Vishwadeep education society’s Roshni paramedical institute since 2020-21 has established itself as premier center for paramedical courses. We run various Certificates, Diploma, B.Vocal & M. Vocal Courses.
              </p>
              <p className="text-slate-600 leading-relaxed text-justify">
                The institute continuously consolidating the system and adding innovative curriculum and increasing effectiveness. We believe in a formal education along with an excellent intellectual qualification to develop skilled students.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className="py-12 bg-brand-navy/10 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/YqqHociTAu8" 
              title="YouTube video player" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="border-0"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Advantage Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-navy mb-2">
            The Roshni Paramedical Institute Advantage
          </h2>
          <div className="h-1 w-24 bg-brand-primary mx-auto mb-10 rounded"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVANTAGES.map((adv, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-slate-100 rounded-xl p-6 text-center flex flex-col items-center shadow-premium shadow-premium-hover transition-all"
              >
                <div className="mb-4 text-brand-primary bg-brand-primary/10 p-3 rounded-lg flex items-center justify-center">
                  {adv.icon}
                </div>
                <h4 className="text-lg font-bold text-brand-primary mb-2">
                  {adv.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-16 px-4 bg-slate-50 border-t border-b border-slate-100">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-navy mb-2">
            POPULAR COURSES
          </h2>
          <div className="h-1 w-16 bg-brand-primary mx-auto mb-10 rounded"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POPULAR_COURSES.map((course) => (
              <div 
                key={course.id} 
                className="bg-white rounded-xl overflow-hidden border border-slate-100 shadow-premium shadow-premium-hover transition-all flex flex-col h-full"
              >
                <div className="h-48 overflow-hidden bg-slate-200">
                  <img 
                    src={course.img} 
                    alt={course.title} 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow text-left">
                  <h4 className="text-md font-bold text-brand-navy mb-4 min-h-[3rem] line-clamp-2">
                    {course.title}
                  </h4>
                  <div className="mt-auto">
                    <Link 
                      to={`/courses/${course.id}`}
                      className="inline-block bg-brand-primary hover:bg-brand-accent text-white font-bold py-2 px-5 rounded-full text-xs transition-colors transition-premium shadow"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placements Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-brand-navy mb-2">
            Students Placed
          </h2>
          <div className="h-1 w-20 bg-brand-primary mx-auto mb-10 rounded"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {PLACED_STUDENTS.map((stud, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-xl overflow-hidden shadow-premium hover:shadow-2xl transition-shadow border border-slate-100 p-2"
              >
                <img 
                  src={stud.img} 
                  alt={stud.name} 
                  className="w-full h-auto object-cover rounded-lg"
                />
                <p className="text-xs font-bold text-slate-500 mt-2">{stud.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
