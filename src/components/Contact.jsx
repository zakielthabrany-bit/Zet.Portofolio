"use client";
import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { PortfolioContext } from '../context/PortfolioContext';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const Contact = () => {
  const { contactInfo } = useContext(PortfolioContext);
  
  // Provide safe fallbacks in case context is missing during fast refresh
  const email = contactInfo?.email || 'zaki.elthabrany@gmail.com';
  const whatsapp = contactInfo?.whatsapp || '6285655655778';

  return (
    <section id="contact" className="py-20 sm:py-24 px-5 sm:px-8 max-w-[1200px] mx-auto">
      <motion.div 
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.15 }}
        className="max-w-[500px]"
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-6 font-heading">Get in Touch</h2>
        <p className="text-base sm:text-lg opacity-80 mb-10 sm:mb-12 max-w-[400px]">
          Interested in working together or have a question? Drop a message and I'll get back to you as soon as possible.
        </p>
        
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider opacity-60 mb-2">Email</p>
            <a href={`mailto:${email}`} className="text-lg sm:text-xl font-medium inline-block w-fit max-w-full break-all pb-1 no-underline hover:opacity-70 transition-opacity">{email}</a>
          </div>
          
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider opacity-60 mb-2">WhatsApp</p>
            <a href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="text-lg sm:text-xl font-medium inline-block w-fit max-w-full break-all pb-1 no-underline hover:opacity-70 transition-opacity">+{whatsapp}</a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
