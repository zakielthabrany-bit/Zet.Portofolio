"use client";
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 bg-[#111111]/95 text-white py-2 px-4 sm:px-6 rounded-full z-50 w-[92%] sm:w-[90%] max-w-[600px] flex justify-between items-center backdrop-blur-md font-heading">
      <nav className="flex w-full justify-between items-center">
        <a href="#home" className="text-white font-bold text-xl no-underline">ZET</a>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 list-none m-0 p-0">
          {navItems.map((item) => (
            <li key={item.name}>
              <a 
                href={item.href} 
                className="text-white/70 hover:text-white font-medium text-sm transition-colors no-underline font-body"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden bg-transparent border-none text-white cursor-pointer p-0"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-[#111111]/95 rounded-[20px] mt-4 p-4 flex flex-col gap-4 text-center md:hidden backdrop-blur-md max-h-[65vh] overflow-y-auto"
          >
            <ul className="list-none m-0 p-0 flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href} 
                    className="text-white font-medium block p-2 no-underline font-body"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
