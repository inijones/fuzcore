'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PricingCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !bgRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    gsap.to(bgRef.current, {
      backgroundPosition: '50% 100%',
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 bg-gradient-radial from-white/10 via-fuz-dark to-fuz-dark bg-[length:100%_200%] bg-top pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-fuz-dark via-transparent to-transparent pointer-events-none" />
      <div ref={contentRef} className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="text-zinc-400 font-sans text-sm tracking-wider mb-4">
          — 06. — GET STARTED
        </p>
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Start building today
        </h2>
        <p className="text-zinc-400 text-lg mb-10">
          Free tier for side projects. Scale when you&apos;re ready. No lock-in.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors duration-200"
          >
            Get started for free
          </Link>
          <Link
            href="#"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl glass text-white font-semibold hover:bg-white/10 transition-colors duration-200"
          >
            Talk to sales
          </Link>
        </div>
        <p className="mt-6 text-sm text-zinc-500">
          No credit card required · Free tier includes 100K requests/month
        </p>
      </div>
    </section>
  );
}
