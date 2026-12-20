"use client";
import React, { useContext } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PortfolioContext } from '../context/PortfolioContext';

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
  const { contactInfo } = useContext(PortfolioContext);
  const whatsapp = contactInfo?.whatsapp || '6285655655778';
  const waHref = `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent("Hi ZET, I'd like to discuss a project.")}`;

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
              className="text-[clamp(2.25rem,9.5vw,6.5rem)] font-bold leading-[0.9] tracking-normal uppercase font-heading flex flex-col items-center"
            >
              <span className="flex overflow-hidden font-pixel">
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
              <span className="flex overflow-hidden font-pixel">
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
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg opacity-60 px-4"
          >
            designs and builds{' '}
            <span className="font-serif italic text-red-600">websites</span> and{' '}
            <span className="font-serif italic text-red-600">landing pages</span>.
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex flex-col items-center mt-12 gap-6"
        >
          <span className="font-heading font-bold text-xl sm:text-2xl md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2">©2026</span>
          
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-text-main)] text-[var(--color-bg-main)] font-semibold text-sm no-underline transition-transform hover:scale-105"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Chat on WhatsApp
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--color-card-bg)] text-[var(--color-text-main)] font-semibold text-sm no-underline transition-colors hover:bg-[var(--color-text-main)] hover:text-[var(--color-bg-main)]"
            >
              View Projects ↗
            </a>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;
