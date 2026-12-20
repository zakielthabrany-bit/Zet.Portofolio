"use client";
import React from 'react';
import { motion } from 'framer-motion';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const Footer = () => {
  return (
    <footer className="bg-black text-[var(--color-bg-main)] py-16 px-8 mt-24 rounded-t-[40px]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div 
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8"
        >
          <h2 className="text-4xl sm:text-5xl md:text-[4rem] font-bold m-0 leading-[0.9] font-pixel">
            LET'S CREATE<br />TOGETHER
          </h2>
          <a 
            href="#contact" 
            className="w-[120px] h-[120px] rounded-full bg-[var(--color-bg-main)] text-black flex items-center justify-center font-bold text-lg transition-transform hover:scale-105 no-underline font-heading"
          >
            START
          </a>
        </motion.div>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-8 text-sm opacity-60 gap-4">
          <p className="m-0">© 2026 ZET STUDIO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#" className="text-[var(--color-bg-main)] no-underline hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[var(--color-bg-main)] no-underline hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
