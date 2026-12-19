"use client";
import React, { useRef, useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioContext } from '../context/PortfolioContext';

const containerVariant = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.15, delayChildren: 0.2 } 
  }
};

const cardVariant = {
  hidden: { opacity: 0, scale: 0.95, y: 20, filter: 'blur(5px)' },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const CategorySlider = ({ category, onImageClick }) => {
  const carouselRef = useRef(null);
  // Hanya tampilkan proyek yang sudah punya gambar atau link.
  const projects = category.projects.filter((project) => project.image || project.url);

  return (
    <div className="mb-24 last:mb-0">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 pr-4 sm:pr-8">
        <motion.h3 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-2xl sm:text-3xl font-heading inline-block border-b-2 border-[var(--color-text-main)] pb-2 mb-6 md:mb-0"
        >
          {category.title}
        </motion.h3>
      </div>

      <motion.div 
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <div 
          ref={carouselRef} 
          className="flex flex-col md:flex-row gap-6 text-left md:overflow-x-auto pb-8 pr-4 sm:pr-8 md:snap-x md:snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              variants={cardVariant}
              onClick={() => {
                if (project.url) window.open(project.url, '_blank', 'noopener,noreferrer');
                else if (project.image) onImageClick(project.image);
              }}
              className={`snap-start flex-shrink-0 w-full md:w-[450px] lg:w-[calc((100%-3rem)/3)] bg-white rounded-2xl overflow-hidden group ${project.url || project.image ? 'cursor-pointer' : ''}`}
            >
              <div className="h-52 sm:h-64 w-full relative overflow-hidden pointer-events-none">
                {project.image ? (
                  <motion.div
                    initial={{ scale: 1.15 }}
                    whileInView={{ scale: 1.06 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="absolute inset-0 w-full h-full"
                    style={{ backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-neutral-200 via-neutral-300 to-neutral-400 flex items-end p-6">
                    <span className="font-heading text-3xl font-bold text-black/20 leading-tight">{project.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 z-10"></div>
                {project.url && (
                  <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-lg font-bold">↗</div>
                )}
              </div>
              <div className="p-5 sm:p-6 relative z-20 pointer-events-none">
                <h3 className="font-heading text-xl font-bold mb-1">{project.title}</h3>
                <p className="text-sm opacity-60 m-0">{project.description || project.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const Portfolio = () => {
  const { categories } = useContext(PortfolioContext);
  const [selectedImage, setSelectedImage] = useState(null);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedImage]);

  return (
    <section id="portfolio" className="pt-12 pb-16 sm:pb-24 max-w-[1400px] mx-auto overflow-hidden relative">
      <div className="text-center mb-12 sm:mb-16 px-5 sm:px-8">
        <motion.h2 
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-4xl sm:text-5xl font-bold font-heading"
        >
          Featured Projects
        </motion.h2>
        <p className="opacity-60 mt-4 max-w-lg mx-auto text-sm sm:text-base">Swipe or drag to explore my website &amp; landing page projects</p>
      </div>

      <div className="pl-4 sm:pl-8">
        {categories.map((category) => (
          <CategorySlider key={category.title} category={category} onImageClick={setSelectedImage} />
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[99999] bg-black/90 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage} 
              alt="Preview" 
              className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
              onClick={(e) => e.stopPropagation()} 
            />
            
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white w-12 h-12 flex items-center justify-center rounded-full bg-black/50 hover:bg-white hover:text-black transition-colors"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
