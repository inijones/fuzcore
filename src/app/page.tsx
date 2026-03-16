'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '@/components/layout/Header';
import LeftBranding from '@/components/layout/LeftBranding';
import SectionNav from '@/components/layout/SectionNav';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import ProductDemo from '@/components/sections/ProductDemo';
import HowItWorks from '@/components/sections/HowItWorks';
import Testimonials from '@/components/sections/Testimonials';
import CEO from '@/components/sections/CEO';
import PricingCTA from '@/components/sections/PricingCTA';
import Footer from '@/components/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <>
      <Header />
      <LeftBranding />
      <SectionNav />
      <main>
        <Hero />
        <Features />
        <ProductDemo />
        <HowItWorks />
        <Testimonials />
        <CEO />
        <PricingCTA />
        <Footer />
      </main>
    </>
  );
}
