'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', title: 'Sign up', desc: 'Create your account in under a minute. No credit card required.' },
  { num: '02', title: 'Connect', desc: 'Link your repo or deploy with our CLI. We support all major frameworks.' },
  { num: '03', title: 'Deploy', desc: 'Push to main and we build and ship. Preview URLs for every PR.' },
  { num: '04', title: 'Scale', desc: 'We handle traffic spikes and global edge. You focus on product.' },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current || !lineRef.current) return;
    const items = itemsRef.current.filter(Boolean);
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 1.2,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 1,
        },
      }
    );
    items.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          delay: i * 0.1,
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-zinc-400 font-sans text-sm tracking-wider mb-4">
          — 04. — HOW IT WORKS
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
          Four steps to production
        </h2>
        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-5 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-white/80 via-white/30 to-transparent origin-top"
          />
          <ul className="space-y-12">
            {steps.map((s, i) => (
              <li key={i} className="relative flex gap-6 md:gap-8 items-start">
                <div
                  ref={(el) => { itemsRef.current[i] = el; }}
                  className="w-10 shrink-0 flex justify-center"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/10 text-white font-sans text-sm">
                    {s.num}
                  </span>
                </div>
                <div className="flex-1 pt-0.5">
                  <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-zinc-400">{s.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
