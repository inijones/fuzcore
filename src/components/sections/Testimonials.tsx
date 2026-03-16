'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: 'Fuzcore cut our deploy time from 20 minutes to under 2. The team never looked back.',
    author: 'Sarah Chen',
    role: 'CTO, Flowbase',
    avatar: 'SC',
  },
  {
    quote: 'Observability out of the box. We finally have one place for logs, metrics, and traces.',
    author: 'Marcus Webb',
    role: 'Lead Engineer, Nexus',
    avatar: 'MW',
  },
  {
    quote: 'The best developer experience we have used. CLI and dashboard are both first-class.',
    author: 'Elena Rodriguez',
    role: 'VP Engineering, Stellar',
    avatar: 'ER',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll('[data-testimonial]');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    gsap.to(trackRef.current, {
      x: `-${active * 100}%`,
      duration: 0.5,
      ease: 'power3.inOut',
    });
  }, [active]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-zinc-400 font-sans text-sm tracking-wider mb-4">
          — 05. — TESTIMONIALS
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
          Loved by engineering teams
        </h2>
        <div className="relative">
          <div className="overflow-hidden rounded-2xl">
            <div
              ref={trackRef}
              className="flex"
              style={{ width: `${testimonials.length * 100}%` }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  data-testimonial
                  className="w-full min-w-0 flex-shrink-0 px-2 md:px-4"
                >
                  <div className="glass rounded-2xl p-8 md:p-10">
                    <blockquote className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold">
                        {t.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{t.author}</p>
                        <p className="text-sm text-zinc-400">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
