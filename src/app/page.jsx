"use client";

import { useContext } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import Contact from '../components/Contact';
import HalftoneWordmarkFooter from '../components/ui/halftone-wordmark-footer';
import { PortfolioContext } from '../context/PortfolioContext';

export default function Home() {
  const { contactInfo } = useContext(PortfolioContext);

  const email = contactInfo?.email || 'zaki.elthabrany@gmail.com';
  const whatsapp = contactInfo?.whatsapp || '6285655655778';

  const footerColumns = [
    {
      title: 'Navigate',
      links: [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: email, href: `mailto:${email}` },
        { label: `+${whatsapp}`, href: `https://wa.me/${whatsapp.replace(/\D/g, '')}` },
      ],
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <HalftoneWordmarkFooter
        wordmark="zet portofolio"
        label="ZET Portofolio"
        meta="©2026 · Websites & Landing Pages"
        columns={footerColumns}
        preset="night"
        palette={{ warm: '#ff3333' }}
        height="clamp(340px, 55vw, 480px)"
      />
    </>
  );
}
