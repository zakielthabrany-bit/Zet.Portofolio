"use client";
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Sparkle = ({ size, color, style, delay = 0 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ position: 'absolute', color: color, ...style }}
    initial={{ scale: 0, opacity: 0, rotate: 0 }}
    animate={{ 
      scale: [0, 1, 1.2, 1, 0], 
      opacity: [0, 1, 1, 1, 0],
      rotate: [0, 45, 90, 135, 180] 
    }}
    transition={{
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay
    }}
    className="pointer-events-none z-50"
  >
    <path d="M12 0C12 6.62742 17.3726 12 24 12C17.3726 12 12 17.3726 12 24C12 17.3726 6.62742 12 0 12C6.62742 12 12 6.62742 12 0Z" fill="currentColor"/>
  </motion.svg>
);

const Hero = () => {
  // Setup scroll tracking for parallax effect
  const { scrollY } = useScroll();
  
  // yParallax: moves the element down half as fast as you scroll (creates depth)
  // opacityParallax: fades out the text as you scroll down
  const yParallax = useTransform(scrollY, [0, 800], [0, 300]);
  const opacityParallax = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-28 pb-10 px-4 sm:px-8 relative overflow-hidden">
      <div className="text-center w-full max-w-[1000px] z-10 relative">
        
        {/* Parallax Wrapper */}
        <motion.div style={{ y: yParallax, opacity: opacityParallax }}>
          <div className="relative inline-block pb-4">
            {/* Animated Sparkles */}
            <Sparkle size={48} color="#ff3333" style={{ top: '-10%', left: '-5%' }} delay={0} />
            <Sparkle size={32} color="#ff6666" style={{ top: '30%', right: '-8%' }} delay={0.4} />
            <Sparkle size={24} color="#ff1a1a" style={{ bottom: '15%', left: '15%' }} delay={0.8} />
            <Sparkle size={40} color="#ff4d4d" style={{ bottom: '-5%', right: '20%' }} delay={1.2} />
            <Sparkle size={20} color="#ff9999" style={{ top: '10%', left: '40%' }} delay={1.6} />

            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 1 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05, delayChildren: 0.2 }
                }
              }}
              className="text-[clamp(2.5rem,11.5vw,8rem)] font-bold leading-[0.9] tracking-[-0.04em] uppercase font-heading flex flex-col items-center"
            >
              <span className="flex overflow-hidden">
                {"ZET".split("").map((letter, i) => (
                  <motion.span 
                    key={`c-${i}`} 
                    variants={{
                      hidden: { y: "120%", opacity: 0 },
                      visible: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="normal-case text-[clamp(0.8rem,2.2vw,1.25rem)] font-medium tracking-[0.2em] sm:tracking-[0.35em] opacity-60 mt-2 mb-1"
              >
                Zaki El Thabrany
              </motion.span>
              <span className="flex overflow-hidden">
                {"PORTOFOLIO".split("").map((letter, i) => (
                  <motion.span 
                    key={`p-${i}`} 
                    variants={{
                      hidden: { y: "120%", opacity: 0 },
                      visible: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            </motion.h1>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center md:items-end mt-12 gap-8 md:gap-0"
        >
          <span className="font-heading font-bold text-xl sm:text-2xl">©2026</span>
          
          <a 
            href="#portfolio" 
            className="font-heading text-sm font-semibold text-[var(--color-text-main)] pb-0.5 no-underline hover:opacity-70 transition-opacity"
          >
            View Selected Works
          </a>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;
