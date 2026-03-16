'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import dynamic from 'next/dynamic';

const Scene = dynamic(() => import('@/components/three/Scene'), { ssr: false });

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(
      lineRef.current,
      { scaleX: 0, transformOrigin: 'left' },
      { scaleX: 1, duration: 0.6 }
    )
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.3'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.5'
      )
      .fromTo(
        ctasRef.current?.children ?? [],
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 },
        '-=0.4'
      );
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-24 pb-32 overflow-hidden bg-black"
    >
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />
      <div className="relative z-[2] max-w-5xl">
        <span
          ref={lineRef}
          className="block w-12 h-0.5 bg-white mb-6 origin-left"
          aria-hidden
        />
        <h1
          ref={headlineRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white"
        >
          WE&apos;RE{' '}
          <span className="relative inline-block">
            FUZCORE
            <span
              className="absolute bottom-1 left-0 w-full h-0.5 bg-white"
              aria-hidden
            />
          </span>
        </h1>
        <p
          ref={subtitleRef}
          className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl font-light"
        >
          The modern platform for teams who ship. Infrastructure, observability,
          and workflows in one place.
        </p>
        <div
          ref={ctasRef}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link
            href="#pricing"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-black font-medium hover:bg-zinc-300 transition-colors duration-200"
          >
            Get Started
          </Link>
          <Link
            href="#features"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg glass text-white font-medium hover:bg-white/10 transition-colors duration-200"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
