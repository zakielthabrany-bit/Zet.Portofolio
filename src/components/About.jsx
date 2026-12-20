"use client";
import React from 'react';
import { motion } from 'framer-motion';

const containerVariant = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.15, delayChildren: 0.1 } 
  }
};

const itemVariant = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const textVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
};

const About = () => {
  return (
    <section id="about" className="pt-20 sm:pt-32 pb-12 px-5 sm:px-8 max-w-[1200px] mx-auto relative z-20">
      <div className="flex justify-center">
        <motion.div 
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="flex flex-col items-center text-center max-w-[700px] w-full"
        >
          <motion.h2 
            variants={textVariant}
            className="text-4xl sm:text-5xl font-bold mb-8 sm:mb-12 font-pixel"
          >
            Hey!
          </motion.h2>
          <motion.p variants={textVariant} className="text-xl sm:text-2xl font-medium mb-4 leading-relaxed">
            I am ZET, a creative developer{' '}
            <span className="font-serif italic text-red-600">
              who designs and builds websites and landing pages.
            </span>
          </motion.p>
          <motion.p variants={textVariant} className="text-base opacity-70 px-2">
            My journey revolves around turning ideas into clean, high-performing digital experiences.
          </motion.p>
          <motion.a 
            variants={textVariant}
            href="#contact" 
            className="inline-block mt-8 px-6 py-2 bg-[var(--color-card-bg)] rounded-full text-[var(--color-text-main)] font-medium transition-colors hover:bg-[var(--color-text-main)] hover:text-[var(--color-bg-main)] no-underline"
          >
            Let's talk ↗
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
