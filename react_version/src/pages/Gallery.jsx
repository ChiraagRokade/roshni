import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const IMAGES = [
  // Page 1
  '/img/img/17.jpg',
  '/img/img/2.jpg',
  '/img/img/3.jpg',
  '/img/img/7.jpg',
  '/img/img/11.jpg',
  '/img/img/12.jpg',
  '/img/img/13.jpg',
  '/img/img/14.jpg',
  '/img/img/15.jpg',
  '/img/img/16.jpg',
  '/img/img/32.jpg',
  '/img/img/33.jpg',
  // Page 2
  '/img/img/27.png',
  '/img/img/28.jpg',
  '/img/img/29.jpg',
  '/img/img/30.jpeg',
  '/img/img/31.jpeg',
  '/img/img/25.png',
  '/img/img/26.png',
  '/img/img/34.jpg',
  '/img/img/35.jpg',
  '/img/img/36.jpg',
  '/img/img/37.jpg',
  '/img/img/38.jpg',
  // Page 3
  '/img/img/39.jpg',
  '/img/img/40.jpg',
  '/img/img/41.jpg',
  '/img/img/42.jpg',
  '/img/img/43.jpg',
  '/img/img/44.jpg',
  '/img/img/18.jpg',
  '/img/img/19.jpg',
  '/img/img/20.jpg',
  '/img/img/21.jpg',
  '/img/img/22.jpg',
  '/img/img/23.jpg'
];

const ITEMS_PER_PAGE = 12;

export default function Gallery() {
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const totalPages = Math.ceil(IMAGES.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentImages = IMAGES.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openLightbox = (idxOnPage) => {
    const globalIdx = startIndex + idxOnPage;
    setLightboxIdx(globalIdx);
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev + 1) % IMAGES.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIdx((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
  };

  return (
    <div className="flex-1 bg-slate-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl space-y-10">
        
        {/* Page Title */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-2">
            Campus Gallery
          </h1>
          <div className="h-1.5 w-16 bg-brand-primary mx-auto rounded"></div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 bg-white p-6 rounded-2xl shadow-premium border border-slate-100">
          {currentImages.map((img, idx) => (
            <div 
              key={idx}
              onClick={() => openLightbox(idx)}
              className="group aspect-4/3 rounded-xl overflow-hidden shadow border border-slate-100 cursor-pointer bg-slate-100 transform hover:scale-[1.02] hover:shadow-lg transition-all duration-300"
            >
              <img 
                src={img} 
                alt={`Campus Gallery ${startIndex + idx + 1}`} 
                className="w-full h-full object-cover select-none filter group-hover:brightness-105 transition-all duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <nav className="flex justify-center items-center gap-1.5 pt-4">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white font-bold text-slate-600 text-sm hover:bg-slate-50 hover:text-brand-primary disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-600 transition-colors cursor-pointer"
            >
              &laquo; Prev
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-10 h-10 rounded-lg border font-bold text-sm transition-colors cursor-pointer ${
                  currentPage === page
                    ? 'bg-brand-primary border-brand-primary text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-brand-primary'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white font-bold text-slate-600 text-sm hover:bg-slate-50 hover:text-brand-primary disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-600 transition-colors cursor-pointer"
            >
              Next &raquo;
            </button>
          </nav>
        )}

      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-brand-accent p-2 bg-white/10 rounded-full transition-colors cursor-pointer"
          >
            <X size={28} />
          </button>

          {/* Prev Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-brand-accent p-3 bg-white/10 rounded-full transition-colors cursor-pointer hidden md:block"
          >
            <ChevronLeft size={32} />
          </button>

          {/* Image Containment */}
          <div 
            className="relative max-w-4xl max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={IMAGES[lightboxIdx]} 
              alt={`Lightbox ${lightboxIdx + 1}`} 
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl select-none"
            />
            
            {/* Nav Arrows inside for mobile */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 md:hidden">
              <button
                onClick={prevImage}
                className="text-white p-2.5 bg-black/60 rounded-full"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextImage}
                className="text-white p-2.5 bg-black/60 rounded-full"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          {/* Next Navigation */}
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-brand-accent p-3 bg-white/10 rounded-full transition-colors cursor-pointer hidden md:block"
          >
            <ChevronRight size={32} />
          </button>

          {/* Caption index */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 font-bold text-xs bg-black/40 py-1 px-3 rounded-full">
            {lightboxIdx + 1} / {IMAGES.length}
          </div>
        </div>
      )}
    </div>
  );
}
