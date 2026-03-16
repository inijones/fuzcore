'use client';

import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEMO_IMAGES = [
  { src: '/demo/demo-1.png', alt: 'Fuzcore dashboard — deployments and metrics' },
  { src: '/demo/demo-2.png', alt: 'Fuzcore dashboard — portfolio and analytics' },
  { src: '/demo/demo-3.png', alt: 'Fuzcore dashboard — workflows and scheduling' },
];

export default function ProductDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;
    gsap.fromTo(
      headlineRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    gsap.fromTo(
      containerRef.current,
      { opacity: 0, scale: 0.98 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    const percentPerSlide = 100 / DEMO_IMAGES.length;
    gsap.to(trackRef.current, {
      x: `-${activeIndex * percentPerSlide}%`,
      duration: 0.6,
      ease: 'power3.inOut',
    });
  }, [activeIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DEMO_IMAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-zinc-400 font-sans text-sm tracking-wider mb-4">
          — 03. — PRODUCT
        </p>
        <h2
          ref={headlineRef}
          className="text-4xl md:text-5xl font-bold text-white mb-4 max-w-2xl"
        >
          See Fuzcore in action
        </h2>
        <p className="text-zinc-400 text-lg max-w-xl mb-16">
          A single dashboard for deployments, logs, and metrics.
        </p>
        <div
          ref={containerRef}
          className="relative rounded-2xl overflow-hidden bg-black border border-white/10 aspect-video min-h-[320px]"
        >
          <div className="absolute inset-0 overflow-hidden">
            <div
              ref={trackRef}
              className="flex h-full"
              style={{ width: `${DEMO_IMAGES.length * 100}%` }}
            >
              {DEMO_IMAGES.map((img, i) => (
                <div
                  key={i}
                  className="relative h-full flex-shrink-0"
                  style={{ width: `${100 / DEMO_IMAGES.length}%` }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-contain object-center bg-black"
                    sizes="(max-width: 768px) 100vw, 66vw"
                    priority
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 px-6">
            {DEMO_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="flex flex-col items-center gap-1.5"
                aria-label={`Go to image ${i + 1} of ${DEMO_IMAGES.length}`}
                aria-current={i === activeIndex ? 'step' : undefined}
              >
                <span
                  className={`block h-2 w-12 rounded-full transition-colors duration-300 ${
                    i === activeIndex ? 'bg-white' : 'bg-white/25 hover:bg-white/40'
                  }`}
                />
                <span className="text-[10px] font-sans text-white/60 tabular-nums">
                  {i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
